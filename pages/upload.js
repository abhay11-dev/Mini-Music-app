import { useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';

export default function Upload() {
  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    releaseDate: '',
    genre: '',
    status: 'pending'
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const router = useRouter();

  const genres = [
    'Pop', 'Rock', 'Hip Hop', 'Electronic', 'Jazz', 'Classical', 
    'Country', 'R&B', 'Reggae', 'Folk', 'Blues', 'Alternative', 
    'Indie', 'Punk', 'Metal', 'Funk', 'Disco', 'House', 'Techno', 'Other'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Track title is required';
    } else if (formData.title.length < 2) {
      newErrors.title = 'Track title must be at least 2 characters';
    }
    
    if (!formData.artist.trim()) {
      newErrors.artist = 'Artist name is required';
    } else if (formData.artist.length < 2) {
      newErrors.artist = 'Artist name must be at least 2 characters';
    }
    
    if (!formData.releaseDate) {
      newErrors.releaseDate = 'Release date is required';
    } else {
      const selectedDate = new Date(formData.releaseDate);
      const today = new Date();
      const maxDate = new Date();
      maxDate.setFullYear(today.getFullYear() + 5);
      
      if (selectedDate < new Date('1900-01-01')) {
        newErrors.releaseDate = 'Release date cannot be before 1900';
      } else if (selectedDate > maxDate) {
        newErrors.releaseDate = 'Release date cannot be more than 5 years in the future';
      }
    }
    
    if (!formData.genre) {
      newErrors.genre = 'Genre is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    try {
      const response = await fetch('/api/tracks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setUploadSuccess(true);
        // Reset form
        setFormData({
          title: '',
          artist: '',
          releaseDate: '',
          genre: '',
          status: 'pending'
        });
        
        // Redirect to dashboard after 2 seconds
        setTimeout(() => {
          router.push('/dashboard');
        }, 2000);
      } else {
        setErrors({ submit: data.message || 'Failed to upload track' });
      }
    } catch (error) {
      setErrors({ submit: 'Upload failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      title: '',
      artist: '',
      releaseDate: '',
      genre: '',
      status: 'pending'
    });
    setErrors({});
    setUploadSuccess(false);
  };

  if (uploadSuccess) {
    return (
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card border-0 shadow-sm">
              <div className="card-body text-center p-5">
                <div className="mb-4">
                  <div className="bg-success bg-opacity-10 p-4 rounded-circle d-inline-flex">
                    <i className="bi bi-check-circle text-success display-4"></i>
                  </div>
                </div>
                <h3 className="text-success mb-3">Upload Successful!</h3>
                <p className="text-muted mb-4">
                  Your track <strong>"{formData.title}"</strong> has been uploaded successfully and is now pending review.
                </p>
                <div className="d-flex gap-2 justify-content-center">
                  <Link href="/dashboard" className="btn btn-primary">
                    <i className="bi bi-grid-3x3-gap me-2"></i>
                    Go to Dashboard
                  </Link>
                  <button 
                    onClick={() => setUploadSuccess(false)}
                    className="btn btn-outline-primary"
                  >
                    <i className="bi bi-plus-circle me-2"></i>
                    Upload Another
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="fade-in">
        {/* Header */}
        <div className="row mb-4">
          <div className="col">
            <div className="d-flex align-items-center">
              <Link href="/dashboard" className="btn btn-outline-secondary me-3">
                <i className="bi bi-arrow-left"></i>
              </Link>
              <div>
                <h1 className="h2 mb-1">
                  <i className="bi bi-cloud-upload me-2 text-primary"></i>
                  Upload New Track
                </h1>
                <p className="text-muted mb-0">Add a new track to your music distribution</p>
              </div>
            </div>
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">
                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="title" className="form-label">
                        <i className="bi bi-music-note me-1"></i>
                        Track Title <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Enter track title"
                        disabled={isLoading}
                      />
                      {errors.title && (
                        <div className="invalid-feedback">{errors.title}</div>
                      )}
                    </div>

                    <div className="col-md-6 mb-3">
                      <label htmlFor="artist" className="form-label">
                        <i className="bi bi-person me-1"></i>
                        Artist Name <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className={`form-control ${errors.artist ? 'is-invalid' : ''}`}
                        id="artist"
                        name="artist"
                        value={formData.artist}
                        onChange={handleChange}
                        placeholder="Enter artist name"
                        disabled={isLoading}
                      />
                      {errors.artist && (
                        <div className="invalid-feedback">{errors.artist}</div>
                      )}
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="releaseDate" className="form-label">
                        <i className="bi bi-calendar-event me-1"></i>
                        Release Date <span className="text-danger">*</span>
                      </label>
                      <input
                        type="date"
                        className={`form-control ${errors.releaseDate ? 'is-invalid' : ''}`}
                        id="releaseDate"
                        name="releaseDate"
                        value={formData.releaseDate}
                        onChange={handleChange}
                        disabled={isLoading}
                      />
                      {errors.releaseDate && (
                        <div className="invalid-feedback">{errors.releaseDate}</div>
                      )}
                    </div>

                    <div className="col-md-6 mb-3">
                      <label htmlFor="genre" className="form-label">
                        <i className="bi bi-tag me-1"></i>
                        Genre <span className="text-danger">*</span>
                      </label>
                      <select
                        className={`form-select ${errors.genre ? 'is-invalid' : ''}`}
                        id="genre"
                        name="genre"
                        value={formData.genre}
                        onChange={handleChange}
                        disabled={isLoading}
                      >
                        <option value="">Select a genre</option>
                        {genres.map((genre) => (
                          <option key={genre} value={genre}>
                            {genre}
                          </option>
                        ))}
                      </select>
                      {errors.genre && (
                        <div className="invalid-feedback">{errors.genre}</div>
                      )}
                    </div>
                  </div>

                  <div className="mb-4">
                    <label htmlFor="status" className="form-label">
                      <i className="bi bi-flag me-1"></i>
                      Status
                    </label>
                    <select
                      className="form-select"
                      id="status"
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      disabled={isLoading}
                    >
                      <option value="pending">Pending Review</option>
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                    <div className="form-text">
                      New tracks are set to "Pending Review" by default
                    </div>
                  </div>

                  {/* File Upload Simulation */}
                  <div className="mb-4">
                    <label className="form-label">
                      <i className="bi bi-file-music me-1"></i>
                      Audio File
                    </label>
                    <div className="border border-2 border-dashed rounded p-4 text-center">
                      <i className="bi bi-cloud-upload display-6 text-muted mb-3"></i>
                      <p className="text-muted mb-2">
                        <strong>Click to upload</strong> or drag and drop
                      </p>
                      <p className="small text-muted mb-0">
                        MP3, WAV, FLAC up to 100MB
                      </p>
                      <input 
                        type="file" 
                        className="form-control mt-3" 
                        accept=".mp3,.wav,.flac"
                        disabled
                      />
                      <small className="text-muted">
                        <em>Note: File upload is simulated for this demo</em>
                      </small>
                    </div>
                  </div>

                  {errors.submit && (
                    <div className="alert alert-danger" role="alert">
                      <i className="bi bi-exclamation-triangle me-2"></i>
                      {errors.submit}
                    </div>
                  )}

                  <div className="d-flex gap-2 justify-content-end">
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={handleReset}
                      disabled={isLoading}
                    >
                      <i className="bi bi-arrow-clockwise me-2"></i>
                      Reset Form
                    </button>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Uploading...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-cloud-upload me-2"></i>
                          Upload Track
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Help Card */}
            <div className="card border-0 shadow-sm mt-4">
              <div className="card-body">
                <h6 className="card-title">
                  <i className="bi bi-info-circle text-info me-2"></i>
                  Upload Guidelines
                </h6>
                <div className="row">
                  <div className="col-md-6">
                    <ul className="list-unstyled small mb-0">
                      <li className="mb-1">
                        <i className="bi bi-check2 text-success me-2"></i>
                        High-quality audio files preferred
                      </li>
                      <li className="mb-1">
                        <i className="bi bi-check2 text-success me-2"></i>
                        Ensure you own the rights to the track
                      </li>
                      <li className="mb-1">
                        <i className="bi bi-check2 text-success me-2"></i>
                        Accurate metadata improves discoverability
                      </li>
                    </ul>
                  </div>
                  <div className="col-md-6">
                    <ul className="list-unstyled small mb-0">
                      <li className="mb-1">
                        <i className="bi bi-check2 text-success me-2"></i>
                        Review takes 24-48 hours
                      </li>
                      <li className="mb-1">
                        <i className="bi bi-check2 text-success me-2"></i>
                        Track title should be unique
                      </li>
                      <li className="mb-1">
                        <i className="bi bi-check2 text-success me-2"></i>
                        Genre helps with categorization
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}