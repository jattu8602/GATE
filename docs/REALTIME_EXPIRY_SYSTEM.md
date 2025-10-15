# Real-time Subscription Expiry System

## 🚀 Overview

The real-time subscription expiry system ensures that users are automatically converted from PAID to FREE role **immediately** when they access the dashboard or any protected route. This provides instant feedback and prevents users from accessing premium features after their subscription expires.

## 🏗️ System Architecture

### **Multi-layered Real-time Checking:**

1. **Server-side Middleware** (First Line of Defense)
2. **Client-side Hook** (Real-time Updates)
3. **Dashboard Layout Integration** (User Experience)
4. **API Endpoints** (Backend Processing)

## 📁 Implementation Details

### **1. Server-side Middleware** (`middleware.js`)

```javascript
// For dashboard routes, check subscription expiry in real-time
if (isDashboardRoute && token && token.role === 'PAID') {
  const now = new Date()
  if (token.paidUntil && new Date(token.paidUntil) <= now) {
    // User's subscription has expired, redirect to payments page
    return NextResponse.redirect(new URL('/dashboard/payments', req.url))
  }
}
```

**How it works:**

- Runs on every dashboard route access
- Checks if user's subscription has expired
- Redirects expired users to payments page
- Prevents access to premium features

### **2. Client-side Hook** (`hooks/useSubscriptionExpiry.js`)

```javascript
export function useSubscriptionExpiry() {
  // Checks subscription status every 5 minutes
  // Updates session if subscription expires
  // Shows notifications for expiring subscriptions
}
```

**Features:**

- Real-time subscription checking
- Automatic session updates
- Expiry notifications
- Periodic checking (every 5 minutes)

### **3. Dashboard Layout Integration** (`app/dashboard/layout.jsx`)

```javascript
export default function DashboardLayout({ children }) {
  const { expiryStatus, showNotification, dismissNotification } =
    useDashboardSubscriptionCheck()

  return (
    <MainLayout isAdmin={false}>
      {children}
      <SubscriptionExpiryNotification
        expiryStatus={expiryStatus}
        showNotification={showNotification}
        onDismiss={dismissNotification}
      />
    </MainLayout>
  )
}
```

**Features:**

- Automatic expiry checking on dashboard access
- Visual notifications for users
- Seamless user experience

### **4. API Endpoints**

#### **`/api/user/check-subscription`** (POST)

- Checks and updates subscription status
- Returns updated user information
- Handles real-time expiry detection

#### **`/api/user/status`** (GET)

- Returns current user status
- Includes real-time expiry checking
- Updates expired users automatically

## 🎯 User Experience Flow

### **Scenario 1: User with Expired Subscription**

1. **User accesses `/dashboard`**
2. **Middleware checks**: Subscription expired → Redirect to `/dashboard/payments`
3. **Client-side hook**: Updates session to FREE role
4. **Notification**: Shows "Subscription Expired" message
5. **User sees**: Payment page with renewal options

### **Scenario 2: User with Expiring Soon Subscription**

1. **User accesses `/dashboard`**
2. **Client-side hook**: Detects expiring subscription (≤7 days)
3. **Notification**: Shows "Subscription Expiring Soon" message
4. **User sees**: Warning with renewal button

### **Scenario 3: User with Active Subscription**

1. **User accesses `/dashboard`**
2. **Client-side hook**: Confirms active subscription
3. **User sees**: Normal dashboard experience
4. **Optional**: Success notification for long-term subscriptions

## 🔧 Technical Implementation

### **Real-time Checking Process:**

```javascript
// 1. User accesses dashboard
// 2. Middleware checks subscription
// 3. Client-side hook runs
// 4. API call to check subscription
// 5. Database update if expired
// 6. Session update
// 7. Notification display
// 8. Redirect if necessary
```

### **Database Updates:**

```javascript
// Update expired user to FREE
await prisma.user.update({
  where: { id: user.id },
  data: {
    role: 'FREE',
    paidUntil: null,
  },
})
```

### **Session Updates:**

```javascript
// Update NextAuth session
await update({
  ...session,
  user: {
    ...session.user,
    role: 'FREE',
    paidUntil: null,
  },
})
```

## 📊 Monitoring and Logging

### **Console Logs:**

```
Middleware: User 123 subscription expired, redirecting to payments
Client-side check: Updated user 123 from PAID to FREE
Real-time expiry check: Updated user 123 from PAID to FREE
```

### **User Notifications:**

- **Expired**: Red notification with "Renew Now" button
- **Expiring Soon**: Orange notification with "Extend Now" button
- **Active**: Green notification (optional)

## 🧪 Testing

### **Test Script:**

```bash
# Test real-time expiry system
node scripts/test-realtime-expiry.js
```

**What it tests:**

- Creates test user with expired subscription
- Simulates dashboard access
- Verifies automatic conversion to FREE
- Tests API endpoints
- Cleans up test data

### **Manual Testing:**

1. **Create expired user** in database
2. **Access dashboard** as that user
3. **Verify redirect** to payments page
4. **Check user role** updated to FREE
5. **Test notifications** display correctly

## 🚀 Deployment

### **Environment Variables:**

```env
# No additional variables needed
# Uses existing database and session configuration
```

### **Vercel Configuration:**

```json
{
  "crons": [
    {
      "path": "/api/cron/check-expired-users",
      "schedule": "0 0 * * *"
    }
  ]
}
```

## 📈 Performance Impact

### **Real-time Checking:**

- **Middleware**: Minimal impact (single date comparison)
- **Client-side**: Runs every 5 minutes for active users
- **API calls**: Only for PAID users
- **Database**: Single query per check

### **Optimization:**

- Only checks PAID users
- Caches results for 5 minutes
- Batches database updates
- Uses efficient queries

## 🛡️ Security Considerations

### **Authentication:**

- All endpoints require valid session
- Middleware validates user tokens
- Client-side hooks check session status

### **Data Protection:**

- No sensitive data in client-side code
- Database updates are atomic
- Session updates are secure

## 🔄 Integration with Existing System

### **Compatible with:**

- ✅ Existing payment system
- ✅ User authentication
- ✅ Admin panel
- ✅ Cron jobs
- ✅ Database schema

### **Enhances:**

- ✅ User experience
- ✅ Subscription management
- ✅ Real-time updates
- ✅ Error prevention

## 📝 Configuration Options

### **Notification Settings:**

```javascript
// Customize notification timing
const NOTIFICATION_DURATION = 5000 // 5 seconds
const CHECK_INTERVAL = 5 * 60 * 1000 // 5 minutes
const EXPIRY_WARNING_DAYS = 7 // Show warning 7 days before expiry
```

### **Redirect Behavior:**

```javascript
// Customize redirect behavior
const REDIRECT_DELAY = 2000 // 2 seconds delay
const REDIRECT_URL = '/dashboard/payments' // Redirect destination
```

## 🎉 Benefits

### **For Users:**

- ✅ Immediate feedback on subscription status
- ✅ Clear notifications about expiry
- ✅ Seamless renewal process
- ✅ No confusion about access levels

### **For Administrators:**

- ✅ Automatic user management
- ✅ Reduced support tickets
- ✅ Better user retention
- ✅ Real-time monitoring

### **For System:**

- ✅ Prevents unauthorized access
- ✅ Maintains data integrity
- ✅ Reduces manual intervention
- ✅ Improves user experience

---

## ✅ Implementation Status

- ✅ Server-side middleware implemented
- ✅ Client-side hooks implemented
- ✅ Dashboard layout integration completed
- ✅ API endpoints created
- ✅ Notification system implemented
- ✅ Testing scripts created
- ✅ Documentation completed

**The real-time subscription expiry system is now fully functional and will automatically handle expired users as soon as they access the dashboard!**
