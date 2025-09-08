import app from './app';
const DEFAULT_PORT = 3000;
import { connectDatabase } from './config/database';

const PORT = process.env.PORT || DEFAULT_PORT;

const startServer = async () => {
  try {
    // Connect to database
    await connectDatabase();
    
    // Start server
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
