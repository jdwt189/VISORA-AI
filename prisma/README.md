# Database Schema Design — VisionScript AI

## Overview

The database uses PostgreSQL with Prisma ORM. Below are the four core models.

## Entity Relationship Diagram (Text)

```
User (1) ──── (0..1) Subscription
User (1) ──── (0..*) VideoJob
User (1) ──── (0..*) ApiKey
```

## Models

### User (`users`)
| Field | Type | Description |
|-------|------|-------------|
| id | String (CUID) | Primary key |
| email | String (unique) | User's email address |
| name | String? | Display name |
| avatarUrl | String? | Profile picture URL |
| emailVerified | DateTime? | When email was verified |
| createdAt | DateTime | Auto-generated |
| updatedAt | DateTime | Auto-updated |

### Subscription (`subscriptions`)
| Field | Type | Description |
|-------|------|-------------|
| id | String (CUID) | Primary key |
| userId | String (unique FK) | Links to User |
| planTier | Enum (STARTER, PRO, ENTERPRISE) | Subscription plan |
| status | Enum | Stripe subscription status |
| stripeCustomerId | String? (unique) | Stripe customer reference |
| stripeSubscriptionId | String? (unique) | Stripe subscription reference |
| currentPeriodStart/End | DateTime? | Billing period |
| cancelAtPeriodEnd | Boolean | Scheduled cancellation |
| trialEndsAt | DateTime? | Trial expiration |
| creditsUsed/Limit | Int | Usage tracking |
| createdAt/updatedAt | DateTime | Timestamps |

### VideoJob (`video_jobs`)
| Field | Type | Description |
|-------|------|-------------|
| id | String (CUID) | Primary key |
| userId | String (FK) | Links to User |
| title | String? | User-friendly title |
| prompt | Text (required) | The script/prompt for generation |
| status | Enum (PENDING, PROCESSING, COMPLETED, FAILED, CANCELED) | Job lifecycle |
| model | Enum (LUMA_DREAM_MACHINE, RUNWAY_GEN_3) | AI model used |
| aspectRatio | String (default "16:9") | Video aspect ratio |
| duration | Int (default 5) | Video length in seconds |
| outputUrl | String? | URL to generated video |
| thumbnailUrl | String? | Video thumbnail |
| errorMessage | Text? | Error details if failed |
| creditsCost | Int (default 1) | Credit consumption |
| metadata | JSON? | Flexible extra data |
| completedAt | DateTime? | When generation finished |

**Indexes:** `[userId]`, `[status]`, `[userId, status]`

### ApiKey (`api_keys`)
| Field | Type | Description |
|-------|------|-------------|
| id | String (CUID) | Primary key |
| userId | String (FK) | Links to User |
| name | String | Key label |
| key | String (unique) | The API key value |
| lastUsed | DateTime? | Last usage timestamp |
| expiresAt | DateTime? | Key expiration |
| createdAt | DateTime | Auto-generated |

**Indexes:** `[userId]`, `[key]`

## Enums
- **PlanTier**: STARTER, PRO, ENTERPRISE
- **SubscriptionStatus**: ACTIVE, CANCELED, PAST_DUE, INCOMPLETE, INCOMPLETE_EXPIRED, TRIALING, UNPAID
- **JobStatus**: PENDING, PROCESSING, COMPLETED, FAILED, CANCELED
- **VideoModel**: LUMA_DREAM_MACHINE, RUNWAY_GEN_3