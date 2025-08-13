# Backend Setup

## Environment Variables Required

Create a `.env` file in the backend directory with the following variables:

```
# ImageKit Configuration
# Get these values from your ImageKit dashboard: https://imagekit.io/dashboard
IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key_here
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key_here
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_endpoint_here

# MongoDB Configuration (required)
MONGODB_URI=your_mongodb_connection_string_here
```

## How to get ImageKit credentials:

1. Go to [ImageKit Dashboard](https://imagekit.io/dashboard)
2. Sign up or log in to your account
3. Go to "Developer Options" in the sidebar
4. Copy your Public Key, Private Key, and URL Endpoint
5. Paste them in your `.env` file

## Issues Fixed:

1. **Typo in fileName**: Fixed `fileNmae` to `fileName` in storage.service.js
2. **Missing error handling**: Added proper try-catch blocks and error responses
3. **Environment variable validation**: Added checks for required ImageKit environment variables
4. **File validation**: Added check to ensure file is uploaded before processing

## Running the server:

```bash
npm install
node server.js
```

The server will run on port 3000. 