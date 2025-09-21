// Mock user database - In a real app, this would be a secure database
const users = [
  {
    id: '1',
    username: 'admin',
    password: 'password', // In real app, this would be hashed
    email: 'admin@musicdistro.com',
    role: 'admin',
    name: 'Admin User'
  },
  {
    id: '2',
    username: 'user',
    password: 'password', // In real app, this would be hashed
    email: 'user@musicdistro.com',
    role: 'user',
    name: 'Regular User'
  }
];

export default function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({
      success: false,
      message: 'Method Not Allowed'
    });
  }

  try {
    const { username, password } = req.body;

    // Validate input
    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: 'Username and password are required'
      });
    }

    // Find user
    const user = users.find(u => u.username === username);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid username or password'
      });
    }

    // Check password (in real app, use bcrypt to compare hashed passwords)
    if (user.password !== password) {
      return res.status(401).json({
        success: false,
        message: 'Invalid username or password'
      });
    }

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;

    // In a real app, you would generate a JWT token here
    const mockToken = `mock-jwt-token-${user.id}-${Date.now()}`;

    res.status(200).json({
      success: true,
      message: 'Login successful',
      user: userWithoutPassword,
      token: mockToken
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Authentication failed',
      error: error.message
    });
  }
}