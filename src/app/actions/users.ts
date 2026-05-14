"use server"

import { z } from "zod"

// Validation schemas
export const updateUserProfileSchema = z.object({
  displayName: z.string().min(2).max(50).optional(),
  bio: z.string().max(500).optional(),
  location: z.string().max(100).optional(),
  website: z.string().url().optional().or(z.literal("")),
})

export const updateNotificationSettingsSchema = z.object({
  examReminders: z.boolean().optional(),
  streakNotifications: z.boolean().optional(),
  leaderboardUpdates: z.boolean().optional(),
  achievementUnlocked: z.boolean().optional(),
  emailNewsletter: z.boolean().optional(),
})

export const followUserSchema = z.object({
  userId: z.string().min(1, "User ID is required"),
})

export type UpdateUserProfileInput = z.infer<typeof updateUserProfileSchema>
export type UpdateNotificationSettingsInput = z.infer<typeof updateNotificationSettingsSchema>
export type FollowUserInput = z.infer<typeof followUserSchema>

// Mock user data store (in production, use database)
const mockUsers = [
  {
    id: "1",
    username: "priyasharma",
    displayName: "Priya Sharma",
    bio: "Aspiring IITian | Class 12",
    avatar: "PS",
    location: "Delhi, India",
    stats: {
      rank: 1,
      totalScore: 12450,
      examsCompleted: 156,
      averageScore: 92,
      streak: 21,
      followers: 1243,
      following: 89,
    },
  },
  {
    id: "2",
    username: "rahulkumar",
    displayName: "Rahul Kumar",
    bio: "Physics enthusiast",
    avatar: "RK",
    location: "Mumbai, India",
    stats: {
      rank: 2,
      totalScore: 11890,
      examsCompleted: 142,
      averageScore: 89,
      streak: 14,
      followers: 892,
      following: 156,
    },
  },
]

/**
 * Get user by username
 */
export async function getUserByUsername(username: string) {
  const user = mockUsers.find((u) => u.username === username)

  if (!user) {
    return { success: false, error: { code: "NOT_FOUND", message: "User not found" } }
  }

  return { success: true, data: user }
}

/**
 * Get user by ID
 */
export async function getUserById(userId: string) {
  const user = mockUsers.find((u) => u.id === userId)

  if (!user) {
    return { success: false, error: { code: "NOT_FOUND", message: "User not found" } }
  }

  return { success: true, data: user }
}

/**
 * Update user profile
 */
export async function updateUserProfile(data: UpdateUserProfileInput) {
  const validated = updateUserProfileSchema.safeParse(data)

  if (!validated.success) {
    return {
      success: false,
      error: {
        code: "VALIDATION_ERROR",
        message: "Invalid data",
        details: validated.error.flatten().fieldErrors,
      },
    }
  }

  // Mock profile update
  const updatedProfile = {
    ...validated.data,
    updatedAt: new Date(),
  }

  return { success: true, data: updatedProfile }
}

/**
 * Update notification settings
 */
export async function updateNotificationSettings(data: UpdateNotificationSettingsInput) {
  const validated = updateNotificationSettingsSchema.safeParse(data)

  if (!validated.success) {
    return {
      success: false,
      error: {
        code: "VALIDATION_ERROR",
        message: "Invalid data",
        details: validated.error.flatten().fieldErrors,
      },
    }
  }

  return { success: true, data: validated.data }
}

/**
 * Follow a user
 */
export async function followUser(data: FollowUserInput) {
  const validated = followUserSchema.safeParse(data)

  if (!validated.success) {
    return {
      success: false,
      error: {
        code: "VALIDATION_ERROR",
        message: "Invalid data",
        details: validated.error.flatten().fieldErrors,
      },
    }
  }

  // Mock follow action
  return {
    success: true,
    data: {
      followerId: "current_user_id",
      followingId: validated.data.userId,
      createdAt: new Date(),
    },
  }
}

/**
 * Unfollow a user
 */
export async function unfollowUser(userId: string) {
  if (!userId) {
    return { success: false, error: { code: "VALIDATION_ERROR", message: "User ID is required" } }
  }

  return { success: true, data: { message: "Unfollowed successfully" } }
}

/**
 * Get user followers
 */
export async function getUserFollowers(userId: string) {
  // Mock followers
  const followers = [
    { id: "3", username: "amitpatel", displayName: "Amit Patel", avatar: "AP" },
    { id: "4", username: "snehareddy", displayName: "Sneha Reddy", avatar: "SR" },
  ]

  return { success: true, data: followers }
}

/**
 * Get user following
 */
export async function getUserFollowing(userId: string) {
  // Mock following
  const following = [
    { id: "5", username: "vikramsingh", displayName: "Vikram Singh", avatar: "VS" },
    { id: "6", username: "anjaligupta", displayName: "Anjali Gupta", avatar: "AG" },
  ]

  return { success: true, data: following }
}

/**
 * Search users
 */
export async function searchUsers(query: string, limit: number = 10) {
  const users = mockUsers.filter(
    (u) =>
      u.username.toLowerCase().includes(query.toLowerCase()) ||
      u.displayName.toLowerCase().includes(query.toLowerCase())
  )

  return {
    success: true,
    data: users.slice(0, limit),
  }
}

/**
 * Get current user (mock - would use session in production)
 */
export async function getCurrentUser() {
  // Return mock current user
  return {
    success: true,
    data: {
      id: "current_user",
      username: "johndoe",
      displayName: "John Doe",
      email: "john@example.com",
      avatar: "JD",
    },
  }
}

/**
 * Update user avatar
 */
export async function updateUserAvatar(avatarUrl: string) {
  if (!avatarUrl) {
    return { success: false, error: { code: "VALIDATION_ERROR", message: "Avatar URL is required" } }
  }

  return { success: true, data: { avatar: avatarUrl } }
}

/**
 * Get user settings
 */
export async function getUserSettings(userId: string) {
  // Mock settings
  const settings = {
    theme: "dark",
    notifications: {
      examReminders: true,
      streakNotifications: true,
      leaderboardUpdates: true,
      achievementUnlocked: true,
      emailNewsletter: false,
    },
    privacy: {
      showProfile: true,
      showStats: true,
      showActivity: true,
    },
    language: "en",
    timezone: "Asia/Kolkata",
  }

  return { success: true, data: settings }
}

/**
 * Update user settings
 */
export async function updateUserSettings(settings: {
  theme?: string
  notifications?: Record<string, boolean>
  privacy?: Record<string, boolean>
  language?: string
  timezone?: string
}) {
  return { success: true, data: settings }
}