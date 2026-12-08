CREATE TABLE IF NOT EXISTS orders (
  id       SERIAL PRIMARY KEY,
  student  VARCHAR(50) NOT NULL,
  item     VARCHAR(50) NOT NULL,
  quantity INTEGER     NOT NULL CHECK (quantity > 0),
  status   VARCHAR(20) NOT NULL DEFAULT 'pending'
);
