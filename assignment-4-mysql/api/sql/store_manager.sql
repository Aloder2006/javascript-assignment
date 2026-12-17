-- 14. create the account and give it the three permissions on every table
CREATE USER IF NOT EXISTS 'store_manager'@'localhost' IDENTIFIED BY '{{PASSWORD}}';
GRANT SELECT, INSERT, UPDATE ON {{DB}}.* TO 'store_manager'@'localhost';

-- 15. take UPDATE away again
REVOKE UPDATE ON {{DB}}.* FROM 'store_manager'@'localhost';

-- 16. DELETE only on Sales
GRANT DELETE ON {{DB}}.Sales TO 'store_manager'@'localhost';

FLUSH PRIVILEGES;

-- what is left in the end
SHOW GRANTS FOR 'store_manager'@'localhost';
