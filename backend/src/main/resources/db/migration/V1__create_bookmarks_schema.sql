CREATE TABLE categories (
  id BIGINT NOT NULL AUTO_INCREMENT,
  name VARCHAR(80) NOT NULL,
  is_default BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP(6) NOT NULL,
  updated_at TIMESTAMP(6) NOT NULL,
  PRIMARY KEY (id),
  CONSTRAINT uk_category_name UNIQUE (name)
) ENGINE=InnoDB;

CREATE TABLE bookmarks (
  id BIGINT NOT NULL AUTO_INCREMENT,
  title VARCHAR(160) NOT NULL,
  url VARCHAR(2048) NOT NULL,
  description TEXT NULL,
  category_id BIGINT NOT NULL,
  favicon_url VARCHAR(2048) NULL,
  is_favorite BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP(6) NOT NULL,
  updated_at TIMESTAMP(6) NOT NULL,
  PRIMARY KEY (id),
  CONSTRAINT fk_bookmark_category FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE RESTRICT,
  INDEX idx_bookmarks_category (category_id),
  INDEX idx_bookmarks_favorite (is_favorite),
  INDEX idx_bookmarks_created (created_at),
  INDEX idx_bookmarks_title (title)
) ENGINE=InnoDB;

INSERT INTO categories (name,is_default,created_at,updated_at) VALUES
('Education',TRUE,UTC_TIMESTAMP(6),UTC_TIMESTAMP(6)),
('Development',TRUE,UTC_TIMESTAMP(6),UTC_TIMESTAMP(6)),
('Productivity',TRUE,UTC_TIMESTAMP(6),UTC_TIMESTAMP(6)),
('Technology',TRUE,UTC_TIMESTAMP(6),UTC_TIMESTAMP(6)),
('Entertainment',TRUE,UTC_TIMESTAMP(6),UTC_TIMESTAMP(6)),
('Tools',TRUE,UTC_TIMESTAMP(6),UTC_TIMESTAMP(6)),
('Social Media',TRUE,UTC_TIMESTAMP(6),UTC_TIMESTAMP(6)),
('Others',TRUE,UTC_TIMESTAMP(6),UTC_TIMESTAMP(6));
