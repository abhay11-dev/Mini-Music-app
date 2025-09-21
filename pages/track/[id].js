import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function TrackDetail() {
  const [track, setTrack] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({});
  const [updateLoading, setUpdateLoading] = useState(false);
  const router = useRouter();
  const { id } = router.query;

  const genres = [
    'Pop', 'Rock', 'Hip Hop', 'Electronic', 'Jazz', 'Classical', 
    'Country', 'R&B', 'Reggae', 'Folk', 'Blues', 'Alternative', 
    'Indie', 'Punk', 'Metal', 'Funk', 'Disco', 'House', 'Techno', 'Other'
  ];

  useEffect(() => {
    if (id) {
      fetchTrack();
    }
  }, [id]);

  const fetchTrack = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/tracks/${id}`);
      const data = await response.json();
      
      if (response.ok) {
        setTrack(data.track);
        setEditData(data.track);
      } else {
        setError(data.message || 'Track not found');
      }
    } catch (error) {
      setError('Failed to fetch track details');
    } finally {
      setLoading(false);
    }
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleUpdateTrack = async (e) => {
    e.preventDefault();
    setUpdateLoading(true);

    try {
      const response = await fetch(`/api/tracks/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editData),
      });

      const data = await response.json();

      if (response.ok) {
        setTrack(data.track);
        setIsEditing(false);
        // Show success message
        alert('Track updated successfully!');
      } else {
        alert(data.message || 'Failed to update track');
      }
    } catch (error) {
      alert('Error updating track');
    } finally {
      setUpdateLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm(`Are you sure you want to delete "${track.title}"?`)) {
      return;
    }

    try {
      const response = await fetch(`/api/tracks/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        router.push('/dashboard');
      } else {
        alert('Failed to delete track');
      }
    } catch (error) {
      alert('Error deleting track');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusBadge = (status) => {
    const badges = {
      active: 'bg-success',
      pending: 'bg-warning text-dark',
      inactive: 'bg-secondary'
    };
    return badges[status] || 'bg-secondary';
  };

  const getStatusIcon = (status) => {
    const icons = {
      active: 'bi-check-circle',
      pending: 'bi-clock',
      inactive: 'bi-pause-circle'
    };
    return icons[status] || 'bi-question-circle';
  };

  if (loading) {
    return <LoadingSpinner message="Loading track details..." />;
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-6 text-center">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-5">
                <i className="bi bi-exclamation-triangle text-warning display-1 mb-3"></i>
                <h3 className="text-danger mb-3">Track Not Found</h3>
                <p className="text-muted mb-4">{error}</p>
                <Link href="/dashboard" className="btn btn-primary">
                  <i className="bi bi-arrow-left me-2"></i>
                  Back to Dashboard
                </Link>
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
            <div className="d-flex align-items-center justify-content-between flex-wrap">
              <div className="d-flex align-items-center">
                <Link href="/dashboard" className="btn btn-outline-secondary me-3">
                  <i className="bi bi-arrow-left"></i>
                </Link>
                <div>
                  <h1 className="h2 mb-1">Track Details</h1>
                  <p className="text-muted mb-0">View and manage track information</p>
                </div>
              </div>
              <div className="d-flex gap-2">
                {!isEditing ? (
                  <>
                    <button
                      className="btn btn-outline-primary"
                      onClick={() => setIsEditing(true)}
                    >
                      <i className="bi bi-pencil me-2"></i>
                      Edit
                    </button>
                    <button
                      className="btn btn-outline-danger"
                      onClick={handleDelete}
                    >
                      <i className="bi bi-trash me-2"></i>
                      Delete
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      className="btn btn-outline-secondary"
                      onClick={() => {
                        setIsEditing(false);
                        setEditData(track);
                      }}
                    >
                      <i className="bi bi-x me-2"></i>
                      Cancel
                    </button>
                    <button
                      className="btn btn-primary"
                      onClick={handleUpdateTrack}
                      disabled={updateLoading}
                    >
                      {updateLoading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Saving...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-check me-2"></i>
                          Save Changes
                        </>
                      )}
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          {/* Main Track Info */}
          <div className="col-lg-8 mb-4">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">
                {!isEditing ? (
                  <>
                    {/* View Mode */}
                    <div className="d-flex align-items-start mb-4">
                      <div className="bg-primary bg-opacity-10 p-4 rounded me-4">
                        <i className="bi bi-music-note display-6 text-primary"></i>
                      </div>
                      <div className="flex-grow-1">
                        <h2 className="mb-2">{track.title}</h2>
                        <h5 className="text-muted mb-3">by {track.artist}</h5>
                        <span className={`badge ${getStatusBadge(track.status)} fs-6`}>
                          <i className={`bi ${getStatusIcon(track.status)} me-1`}></i>
                          {track.status.charAt(0).toUpperCase() + track.status.slice(1)}
                        </span>
                      </div>
                    </div>

                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label text-muted">Genre</label>
                        <div className="bg-light p-2 rounded">
                          <span className="badge bg-primary">{track.genre}</span>
                        </div>
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label text-muted">Release Date</label>
                        <div className="bg-light p-2 rounded">
                          <i className="bi bi-calendar-event me-2"></i>
                          {formatDate(track.releaseDate)}
                        </div>
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label text-muted">Track ID</label>
                        <div className="bg-light p-2 rounded font-monospace">
                          {track.id}
                        </div>
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label text-muted">Upload Date</label>
                        <div className="bg-light p-2 rounded">
                          <i className="bi bi-clock me-2"></i>
                          {formatDate(track.uploadDate || track.releaseDate)}
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Edit Mode */}
                    <form onSubmit={handleUpdateTrack}>
                      <div className="row">
                        <div className="col-md-6 mb-3">
                          <label htmlFor="edit-title" className="form-label">
                            <i className="bi bi-music-note me-1"></i>
                            Track Title
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            id="edit-title"
                            name="title"
                            value={editData.title}
                            onChange={handleEditChange}
                            required
                          />
                        </div>
                        <div className="col-md-6 mb-3">
                          <label htmlFor="edit-artist" className="form-label">
                            <i className="bi bi-person me-1"></i>
                            Artist Name
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            id="edit-artist"
                            name="artist"
                            value={editData.artist}
                            onChange={handleEditChange}
                            required
                          />
                        </div>
                      </div>

                      <div className="row">
                        <div className="col-md-6 mb-3">
                          <label htmlFor="edit-genre" className="form-label">
                            <i className="bi bi-tag me-1"></i>
                            Genre
                          </label>
                          <select
                            className="form-select"
                            id="edit-genre"
                            name="genre"
                            value={editData.genre}
                            onChange={handleEditChange}
                            required
                          >
                            {genres.map((genre) => (
                              <option key={genre} value={genre}>
                                {genre}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="col-md-6 mb-3">
                          <label htmlFor="edit-releaseDate" className="form-label">
                            <i className="bi bi-calendar-event me-1"></i>
                            Release Date
                          </label>
                          <input
                            type="date"
                            className="form-control"
                            id="edit-releaseDate"
                            name="releaseDate"
                            value={editData.releaseDate}
                            onChange={handleEditChange}
                            required
                          />
                        </div>
                      </div>

                      <div className="mb-3">
                        <label htmlFor="edit-status" className="form-label">
                          <i className="bi bi-flag me-1"></i>
                          Status
                        </label>
                        <select
                          className="form-select"
                          id="edit-status"
                          name="status"
                          value={editData.status}
                          onChange={handleEditChange}
                        >
                          <option value="pending">Pending Review</option>
                          <option value="active">Active</option>
                          <option value="inactive">Inactive</option>
                        </select>
                      </div>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="col-lg-4">
            {/* Audio Player Simulation */}
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body">
                <h6 className="card-title">
                  <i className="bi bi-play-circle me-2"></i>
                  Audio Preview
                </h6>
                <div className="bg-light rounded p-4 text-center">
                  <i className="bi bi-music-note-beamed display-4 text-muted mb-3"></i>
                  <p className="text-muted mb-3">Audio player would appear here</p>
                  <button className="btn btn-outline-primary" disabled>
                    <i className="bi bi-play me-2"></i>
                    Play Preview
                  </button>
                </div>
              </div>
            </div>

            {/* Statistics */}
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body">
                <h6 className="card-title">
                  <i className="bi bi-graph-up me-2"></i>
                  Statistics
                </h6>
                <div className="row text-center">
                  <div className="col-6">
                    <div className="border-end">
                      <div className="h4 mb-0 text-primary">0</div>
                      <small className="text-muted">Plays</small>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="h4 mb-0 text-success">0</div>
                    <small className="text-muted">Downloads</small>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="card border-0 shadow-sm">
              <div className="card-body">
                <h6 className="card-title">
                  <i className="bi bi-tools me-2"></i>
                  Quick Actions
                </h6>
                <div className="d-grid gap-2">
                  <button className="btn btn-outline-primary btn-sm" disabled>
                    <i className="bi bi-share me-2"></i>
                    Share Track
                  </button>
                  <button className="btn btn-outline-secondary btn-sm" disabled>
                    <i className="bi bi-download me-2"></i>
                    Download
                  </button>
                  <button className="btn btn-outline-info btn-sm" disabled>
                    <i className="bi bi-graph-up me-2"></i>
                    View Analytics
                  </button>
                </div>
                <small className="text-muted mt-2 d-block">
                  <em>Actions available in full version</em>
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}