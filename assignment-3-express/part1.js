// 1. What is the Node.js Event Loop?
// The event loop is what lets Node do many things at the same time with one thread.
// It keeps checking the call stack, and when the stack is empty it takes the next callback from the queue and runs it.
// That is how the async code runs after the normal code finishes.

// 2. What is Libuv and what role does it play in Node.js?
// Libuv is the C library under Node that does the async work: the event loop, the thread pool, timers, files and network.
// Node asks libuv to do the operation and libuv tells it when it is finished.

// 3. How does Node.js handle asynchronous operations under the hood?
// The operation is given to libuv. Network calls are handled by the operating system, and heavy things like fs, crypto and dns use the thread pool.
// When the work is done the callback goes to the queue, and the event loop runs it when the stack is empty.

// 4. Difference between the call stack, the event queue and the event loop
// The call stack is where the functions run right now.
// The event queue holds the callbacks that are ready to run.
// The event loop moves a callback from the queue to the stack when the stack is empty.

// 5. What is the thread pool and how to set its size?
// It is a group of threads libuv uses for heavy work so the main thread does not block.
// The default size is 4, and you change it with the UV_THREADPOOL_SIZE environment variable before the app starts.

// 6. How does Node.js handle blocking and non-blocking code?
// Blocking code stops the thread until it finishes, like readFileSync, so nothing else runs meanwhile.
// Non-blocking code starts the work and continues, like readFile with a callback, and the event loop runs the callback when it is done.
