// Mock database - In a real app, this would be a database
let tracks = [
  {
    id: '1',
    title: 'Summer Vibes',
    artist: 'DJ Electronic',
    genre: 'Electronic',
    releaseDate: '2024-06-15',
    status: 'active',
    uploadDate: '2024-06-10'
  },
  {
    id: '2',
    title: 'Midnight Blues',
    artist: 'Sarah Johnson',
    genre: 'Blues',
    releaseDate: '2024-05-20',
    status: 'active',
    uploadDate: '2024-05-15'
  },
  {
    id: '3',
    title: 'Rock the Night',
    artist: 'Thunder Band',
    genre: 'Rock',
    releaseDate: '2024-07-01',
    status: 'pending',
    uploadDate: '2024-06-25'
  },
  {
    id: '4',
    title: 'Jazz Fusion',
    artist: 'Miles Davis Jr.',
    genre: 'Jazz',
    releaseDate: '2024-04-10',
    status: 'inactive',
    uploadDate: '2024-04-05'
  },
  {
    id: '5',
    title: 'Pop Dreams',
    artist: 'Luna Star',
    genre: 'Pop',
    releaseDate: '2024-08-15',
    status: 'pending',
    uploadDate: '2024-08-10'
  }
];

// Helper function to generate unique ID
const generateId = () => {
  return (Date.now() + Math.random()).toString(36);
};

// Helper function to validate track data
const validateTrack = (trackData) => {
  const errors = [];
  
  if (!trackData.title || trackData.title.trim().length < 2) {
    errors.push('Title must be at least 2 characters long');
  }
  
  if (!trackData.artist || trackData.artist.trim().length < 2) {
    errors.push('Artist name must be at least 2 characters long');
  }
  
  if (!trackData.genre) {
    errors.push('Genre is required');
  }
  
  if (!trackData.releaseDate) {
    errors.push('Release date is required');
  } else {
    const releaseDate = new Date(trackData.releaseDate);
    const today = new Date();
    const maxDate = new Date();
    maxDate.setFullYear(today.getFullYear() + 5);
    
    if (isNaN(releaseDate.getTime())) {
      errors.push('Invalid release date format');
    } else if (releaseDate < new Date('1900-01-01')) {
      errors.push('Release date cannot be before 1900');
    } else if (releaseDate > maxDate) {
      errors.push('Release date cannot be more than 5 years in the future');
    }
  }
  
  if (trackData.status && !['active', 'pending', 'inactive'].includes(trackData.status)) {
    errors.push('Invalid status value');
  }
  
  return errors;
};

export default function handler(req, res) {
  const { method, query } = req;

  switch (method) {
    case 'GET':
      // Get all tracks with optional search
      try {
        let filteredTracks = [...tracks];
        
        // Search functionality
        if (query.search) {
          const searchTerm = query.search.toLowerCase();
          filteredTracks = filteredTracks.filter(track =>
            track.title.toLowerCase().includes(searchTerm) ||
            track.artist.toLowerCase().includes(searchTerm) ||
            track.genre.toLowerCase().includes(searchTerm)
          );
        }
        
        // Status filter
        if (query.status && query.status !== 'all') {
          filteredTracks = filteredTracks.filter(track => track.status === query.status);
        }
        
        // Sort functionality
        if (query.sortBy) {
          const sortBy = query.sortBy;
          const sortOrder = query.sortOrder === 'desc' ? -1 : 1;
          
          filteredTracks.sort((a, b) => {
            let aValue = a[sortBy];
            let bValue = b[sortBy];
            
            if (sortBy === 'releaseDate' || sortBy === 'uploadDate') {
              aValue = new Date(aValue);
              bValue = new Date(bValue);
            }
            
            if (aValue < bValue) return -1 * sortOrder;
            if (aValue > bValue) return 1 * sortOrder;
            return 0;
          });
        }
        
        res.status(200).json({
          success: true,
          tracks: filteredTracks,
          total: filteredTracks.length
        });
      } catch (error) {
        res.status(500).json({
          success: false,
          message: 'Failed to fetch tracks',
          error: error.message
        });
      }
      break;

    case 'POST':
      // Create new track
      try {
        const trackData = req.body;
        
        // Validate input
        const validationErrors = validateTrack(trackData);
        if (validationErrors.length > 0) {
          return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: validationErrors
          });
        }
        
        // Check for duplicate title by same artist
        const existingTrack = tracks.find(track => 
          track.title.toLowerCase() === trackData.title.toLowerCase() &&
          track.artist.toLowerCase() === trackData.artist.toLowerCase()
        );
        
        if (existingTrack) {
          return res.status(409).json({
            success: false,
            message: 'A track with this title by this artist already exists'
          });
        }
        
        // Create new track
        const newTrack = {
          id: generateId(),
          title: trackData.title.trim(),
          artist: trackData.artist.trim(),
          genre: trackData.genre,
          releaseDate: trackData.releaseDate,
          status: trackData.status || 'pending',
          uploadDate: new Date().toISOString().split('T')[0]
        };
        
        tracks.push(newTrack);
        
        res.status(201).json({
          success: true,
          message: 'Track uploaded successfully',
          track: newTrack
        });
      } catch (error) {
        res.status(500).json({
          success: false,
          message: 'Failed to create track',
          error: error.message
        });
      }
      break;

    default:
      res.setHeader('Allow', ['GET', 'POST']);
      res.status(405).json({
        success: false,
        message: `Method ${method} Not Allowed`
      });
  }
}