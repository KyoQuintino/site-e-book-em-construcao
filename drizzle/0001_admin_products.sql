CREATE TABLE IF NOT EXISTS `admin_products` (
  `id` varchar(120) NOT NULL,
  `data` text NOT NULL,
  `isDeleted` boolean NOT NULL DEFAULT false,
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  `updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `admin_products_id` PRIMARY KEY(`id`)
);
