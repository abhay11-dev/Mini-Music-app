// Mock database - In a real app, this would be a database
// This should be shared with the main tracks.js file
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
  const { id } = query;

  // Find track by ID
  const trackIndex = tracks.findIndex(track => track.id === id);
  const track = tracks[trackIndex];

  switch (method) {
    case 'GET':
      // Get single track
      try {
        if (!track) {
          return res.status(404).json({
            success: false,
            message: 'Track not found'
          });
        }

        res.status(200).json({
          success: true,
          track: track
        });
      } catch (error) {
        res.status(500).json({
          success: false,
          message: 'Failed to fetch track',
          error: error.message
        });
      }
      break;

    case 'PUT':
      // Update track
      try {
        if (!track) {
          return res.status(404).json({
            success: false,
            message: 'Track not found'
          });
        }

        const updateData = req.body;
        
        // Validate input
        const validationErrors = validateTrack(updateData);
        if (validationErrors.length > 0) {
          return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: validationErrors
          });
        }

        // Check for duplicate title by same artist (excluding current track)
        const existingTrack = tracks.find(t => 
          t.id !== id &&
          t.title.toLowerCase() === updateData.title.toLowerCase() &&
          t.artist.toLowerCase() === updateData.artist.toLowerCase()
        );
        
        if (existingTrack) {
          return res.status(409).json({
            success: false,
            message: 'A track with this title by this artist already exists'
          });
        }

        // Update track
        const updatedTrack = {
          ...track,
          title: updateData.title.trim(),
          artist: updateData.artist.trim(),
          genre: updateData.genre,
          releaseDate: updateData.releaseDate,
          status: updateData.status || track.status
        };

        tracks[trackIndex] = updatedTrack;

        res.status(200).json({
          success: true,
          message: 'Track updated successfully',
          track: updatedTrack
        });
      } catch (error) {
        res.status(500).json({
          success: false,
          message: 'Failed to update track',
          error: error.message
        });
      }
      break;

    case 'DELETE':
      // Delete track
      try {
        if (!track) {
          return res.status(404).json({
            success: false,
            message: 'Track not found'
          });
        }

        tracks.splice(trackIndex, 1);

        res.status(200).json({
          success: true,
          message: 'Track deleted successfully'
        });
      } catch (error) {
        res.status(500).json({
          success: false,
          message: 'Failed to delete track',
          error: error.message
        });
      }
      break;

    default:
      res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
      res.status(405).json({
        success: false,
        message: `Method ${method} Not Allowed`
      });
  }
}