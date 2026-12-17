const { after, before, test } = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');

process.env.DB_DIALECT = 'sqlite';
process.env.DB_STORAGE = ':memory:';
const app = require('../src/app');
const sequelize = require('../src/common/db/connection');
const { User, Post, Comment } = require('../src/common/db/models');
let server;
let baseUrl;

before(async () => {
  await sequelize.sync();
  server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  if (server) await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  await sequelize.close();
});

async function call(method, path, status, body) {
  const response = await fetch(baseUrl + path, {
    method,
    ...(body === undefined ? {} : { headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
  });
  const data = await response.json();
  assert.equal(response.status, status, `${method} ${path}: ${JSON.stringify(data)}`);
  return data;
}

const signup = { name: 'Sara Ali', email: 'sara@example.com', password: 'example123' };

test('Users: signup, duplicate email, user by email and id, and PUT with validation skipped', async () => {
  const post = (data, status) => call('POST', '/users/signup', status, data);
  assert.match((await post({ ...signup, email: 'invalid' }, 400)).message, /email/i);
  assert.match((await post({ ...signup, password: '123456' }, 400)).message, /longer than 6/);
  assert.match((await post({ ...signup, name: 'Al' }, 400)).message, /longer than 2/);
  assert.equal(await User.count(), 0);
  assert.deepEqual(await post(signup, 201), { message: 'User added successfully.' });
  assert.deepEqual(await post(signup, 409), { message: 'Email already exists.' });
  assert.match((await User.findByPk(1)).password, /^[0-9a-f]{32}:[0-9a-f]{128}$/);
  const { user } = await call('GET', '/users/by-email?email=sara%40example.com', 200);
  assert.deepEqual(Object.keys(user).sort(), ['createdAt', 'email', 'id', 'name', 'role', 'updatedAt']);
  const byId = await call('GET', `/user/${user.id}`, 200);
  assert.deepEqual(Object.keys(byId).sort(), ['createdAt', 'email', 'id', 'name', 'updatedAt']);
  assert.deepEqual(await call('GET', '/user/999', 404), { message: 'no user found' });
  assert.deepEqual(await call('GET', '/users/by-email?email=nobody%40example.com', 404), { message: 'no user found' });
  await call('PUT', '/users/2', 200, { name: 'Omar Ali', email: 'not-an-email', role: 'user', age: 30 });
  assert.equal((await call('GET', '/user/2', 200)).email, 'not-an-email');
  await call('PUT', '/users/2', 200, { name: 'Omar Salem', password: 'short' });
  assert.equal((await call('GET', '/user/2', 200)).name, 'Omar Salem');
  assert.equal(await User.count(), 2);
  assert.match((await User.findByPk(2)).password, /^[0-9a-f]{32}:[0-9a-f]{128}$/);
  await call('PUT', '/users/3', 400, { name: 'Al', email: 'example' });
  await call('PUT', '/users/2', 409, { email: signup.email });
});

test('Posts and Comments: all routes, projections, ownership, count, and paranoid delete', async () => {
  const post = { title: 'First post', content: 'First post body', userId: 1 };
  await call('POST', '/posts', 400, { ...post, userId: 999 });
  await call('POST', '/posts', 201, post);
  await call('POST', '/posts', 201, { ...post, title: 'Empty post' });
  const posts = await call('GET', '/posts/details', 200);
  const [{ id: postId }, { id: emptyId }] = posts;
  assert.deepEqual(posts[0], { id: postId, title: post.title, user: { id: 1, name: signup.name }, comments: [] });
  await call('POST', '/comments', 404, { comments: [{ content: 'Test', postId: 999, userId: 1 }] });
  await call('POST', '/comments', 201, {
    comments: ['A useful comment', 'A second comment', 'Third message 100%', 'Last message'].map((content, index) => ({
      content, postId, userId: index === 0 ? 2 : 1
    }))
  });
  const rows = await Comment.findAll({ order: [['id', 'ASC']] });
  const firstId = rows[0].id;
  assert.deepEqual((await call('GET', '/posts/details', 200))[0].comments[0], { id: firstId, content: 'A useful comment' });
  assert.deepEqual(await call('GET', '/posts/comment-count', 200), [
    { id: postId, title: post.title, commentCount: 4 },
    { id: emptyId, title: 'Empty post', commentCount: 0 }
  ]);
  await call('PATCH', `/comments/${firstId}`, 403, { userId: 1, content: 'Should not change' });
  await call('PATCH', '/comments/999', 404, { userId: 2, content: 'Should not change' });
  await call('PATCH', `/comments/${firstId}`, 200, { userId: 2, content: 'Updated comment' });
  const data = { postId, userId: 1, content: 'Another comment' };
  const created = await call('POST', '/comments/find-or-create', 201, data);
  const existing = await call('POST', '/comments/find-or-create', 200, data);
  assert.equal(created.created, true);
  assert.deepEqual(existing, { comment: created.comment, created: false });
  const search = await call('GET', '/comments/search?word=COMMENT', 200);
  assert.equal(search.count, 3);
  assert.equal(search.comments.length, 3);
  assert.equal((await call('GET', '/comments/search?word=%25', 200)).count, 1);
  assert.deepEqual(await call('GET', '/comments/search?word=missing', 404), { message: 'no comments found.' });
  const newest = await call('GET', `/comments/newest/${postId}`, 200);
  assert.deepEqual(newest.map(comment => comment.id), [created.comment.id, rows[3].id, rows[2].id]);
  assert.deepEqual(Object.keys(newest[0]).sort(), ['content', 'createdAt', 'id']);
  assert.deepEqual(await call('GET', `/comments/newest/${emptyId}`, 200), []);
  assert.deepEqual(await call('GET', `/comments/details/${firstId}`, 200), {
    id: firstId,
    content: 'Updated comment',
    user: { id: 2, name: 'Omar Salem', email: 'not-an-email' },
    post: { id: postId, title: post.title, content: post.content }
  });
  await call('GET', '/comments/details/999', 404);
  await call('DELETE', `/posts/${postId}`, 403, { userId: 2 });
  await call('DELETE', `/posts/${postId}`, 200, { userId: 1 });
  await call('DELETE', `/posts/${postId}`, 404, { userId: 1 });
  assert.equal(await Post.findByPk(postId), null);
  assert.ok((await Post.findByPk(postId, { paranoid: false })).deletedAt instanceof Date);
  assert.equal(await Comment.count(), 5);
  assert.deepEqual(await call('GET', '/posts/comment-count', 200), [{ id: emptyId, title: 'Empty post', commentCount: 0 }]);
});
