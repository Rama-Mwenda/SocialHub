CREATE TABLE `feedItems` (
	`id` varchar(64) NOT NULL,
	`userId` varchar(64) NOT NULL,
	`platformId` varchar(64) NOT NULL,
	`externalId` varchar(255) NOT NULL,
	`type` varchar(50) NOT NULL,
	`authorName` varchar(255) NOT NULL,
	`authorTitle` text,
	`authorAvatar` text,
	`content` text,
	`imageUrl` text,
	`likes` int DEFAULT 0,
	`comments` int DEFAULT 0,
	`shares` int DEFAULT 0,
	`timestamp` varchar(100) NOT NULL,
	`externalUrl` text,
	`metadata` json,
	`createdAt` timestamp DEFAULT (now()),
	`updatedAt` timestamp DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `feedItems_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `messages` (
	`id` varchar(64) NOT NULL,
	`userId` varchar(64) NOT NULL,
	`platformId` varchar(64) NOT NULL,
	`senderName` varchar(255) NOT NULL,
	`senderAvatar` text,
	`preview` text,
	`isUnread` boolean DEFAULT true,
	`externalId` varchar(255) NOT NULL,
	`createdAt` timestamp DEFAULT (now()),
	CONSTRAINT `messages_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `notifications` (
	`id` varchar(64) NOT NULL,
	`userId` varchar(64) NOT NULL,
	`platformId` varchar(64) NOT NULL,
	`type` varchar(50) NOT NULL,
	`fromUser` varchar(255) NOT NULL,
	`action` text,
	`content` text,
	`isRead` boolean DEFAULT false,
	`createdAt` timestamp DEFAULT (now()),
	CONSTRAINT `notifications_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `platforms` (
	`id` varchar(64) NOT NULL,
	`name` varchar(100) NOT NULL,
	`icon` varchar(50) NOT NULL,
	`color` varchar(7) NOT NULL,
	`description` text,
	`createdAt` timestamp DEFAULT (now()),
	CONSTRAINT `platforms_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `userPlatforms` (
	`id` varchar(64) NOT NULL,
	`userId` varchar(64) NOT NULL,
	`platformId` varchar(64) NOT NULL,
	`isActive` boolean DEFAULT false,
	`accessToken` text,
	`createdAt` timestamp DEFAULT (now()),
	`updatedAt` timestamp DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `userPlatforms_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `users` ADD `accentColor` varchar(7) DEFAULT '#9333ea';--> statement-breakpoint
ALTER TABLE `users` ADD `isDarkMode` boolean DEFAULT true;