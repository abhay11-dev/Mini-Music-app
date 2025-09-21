import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import LoadingSpinner from '../components/LoadingSpinner';

export default function Dashboard() {
  const [tracks, setTracks] = useState([]);
  const [filteredTracks, setFilteredTracks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('releaseDate');
  const [sortOrder, setSortOrder] = useState('desc');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [trackToDelete, setTrackToDelete] = useState(null);
  const router = useRouter();

  // Fetch tracks from API
  useEffect(() => {
    fetchTracks();
  }, []);

  // Filter and sort tracks
  useEffect(() => {
    let filtered = tracks.filter(track => {
      const matchesSearch = track.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           track.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           track.genre.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || track.status === statusFilter;
      return matchesSearch && matchesStatus;
    });

    // Sort tracks
    filtered.sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];
      
      if (sortBy === 'releaseDate') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      }
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    setFilteredTracks(filtered);
  }, [tracks, searchTerm, statusFilter, sortBy, sortOrder]);

  const fetchTracks = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/tracks');
      const data = await response.json();
      if (response.ok) {
        setTracks(data.tracks);
      } else {
        console.error('Failed to fetch tracks:', data.message);
      }
    } catch (error) {
      console.error('Error fetching tracks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`/api/tracks/${id}`, {
        method: 'DELETE',
      });
      
      if (response.ok) {
        setTracks(tracks.filter(track => track.id !== id));
        setShowDeleteModal(false);
        setTrackToDelete(null);
      } else {
        alert('Failed to delete track');
      }
    } catch (error) {
      console.error('Error deleting track:', error);
      alert('Error deleting track');
    }
  };

  const confirmDelete = (track) => {
    setTrackToDelete(track);
    setShowDeleteModal(true);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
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

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  const getSortIcon = (field) => {
    if (sortBy !== field) return 'bi-arrow-down-up';
    return sortOrder === 'asc' ? 'bi-arrow-up' : 'bi-arrow-down';
  };

  if (loading) {
    return <LoadingSpinner message="Loading tracks..." />;
  }

  return (
    <div className="container-fluid py-4">
      <div className="fade-in">
        {/* Header */}
        <div className="row mb-4">
          <div className="col">
            <div className="d-flex justify-content-between align-items-center flex-wrap">
              <div>
                <h1 className="h2 mb-1">
                  <i className="bi bi-grid-3x3-gap me-2 text-primary"></i>
                  Dashboard
                </h1>
                <p className="text-muted mb-0">Manage your music tracks</p>
              </div>
              <Link href="/upload" className="btn btn-primary">
                <i className="bi bi-plus-circle me-2"></i>
                Add New Track
              </Link>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="row mb-4">
          <div className="col-md-3 col-sm-6 mb-3">
            <div className="card card-hover border-0 shadow-sm">
              <div className="card-body">
                <div className="d-flex align-items-center">
                  <div className="flex-shrink-0">
                    <div className="bg-primary bg-opacity-10 p-3 rounded">
                      <i className="bi bi-music-note-list text-primary fs-4"></i>
                    </div>
                  </div>
                  <div className="flex-grow-1 ms-3">
                    <h6 className="mb-0">Total Tracks</h6>
                    <h4 className="mb-0">{tracks.length}</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-3 col-sm-6 mb-3">
            <div className="card card-hover border-0 shadow-sm">
              <div className="card-body">
                <div className="d-flex align-items-center">
                  <div className="flex-shrink-0">
                    <div className="bg-success bg-opacity-10 p-3 rounded">
                      <i className="bi bi-check-circle text-success fs-4"></i>
                    </div>
                  </div>
                  <div className="flex-grow-1 ms-3">
                    <h6 className="mb-0">Active</h6>
                    <h4 className="mb-0">{tracks.filter(t => t.status === 'active').length}</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-3 col-sm-6 mb-3">
            <div className="card card-hover border-0 shadow-sm">
              <div className="card-body">
                <div className="d-flex align-items-center">
                  <div className="flex-shrink-0">
                    <div className="bg-warning bg-opacity-10 p-3 rounded">
                      <i className="bi bi-clock text-warning fs-4"></i>
                    </div>
                  </div>
                  <div className="flex-grow-1 ms-3">
                    <h6 className="mb-0">Pending</h6>
                    <h4 className="mb-0">{tracks.filter(t => t.status === 'pending').length}</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-3 col-sm-6 mb-3">
            <div className="card card-hover border-0 shadow-sm">
              <div className="card-body">
                <div className="d-flex align-items-center">
                  <div className="flex-shrink-0">
                    <div className="bg-secondary bg-opacity-10 p-3 rounded">
                      <i className="bi bi-pause-circle text-secondary fs-4"></i>
                    </div>
                  </div>
                  <div className="flex-grow-1 ms-3">
                    <h6 className="mb-0">Inactive</h6>
                    <h4 className="mb-0">{tracks.filter(t => t.status === 'inactive').length}</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body">
            <div className="row g-3">
              <div className="col-md-6">
                <div className="search-box">
                  <i className="bi bi-search search-icon"></i>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search tracks, artists, or genres..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div className="col-md-3">
                <select
                  className="form-select"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="pending">Pending</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              <div className="col-md-3">
                <div className="d-flex gap-2">
                  <button
                    className="btn btn-outline-secondary flex-fill"
                    onClick={() => {
                      setSearchTerm('');
                      setStatusFilter('all');
                    }}
                  >
                    <i className="bi bi-arrow-clockwise me-1"></i>
                    Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tracks Table */}
        <div className="card border-0 shadow-sm">
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th 
                      scope="col" 
                      className="cursor-pointer user-select-none"
                      onClick={() => handleSort('title')}
                    >
                      <div className="d-flex align-items-center">
                        Track Title
                        <i className={`bi ${getSortIcon('title')} ms-1`}></i>
                      </div>
                    </th>
                    <th 
                      scope="col"
                      className="cursor-pointer user-select-none"
                      onClick={() => handleSort('artist')}
                    >
                      <div className="d-flex align-items-center">
                        Artist
                        <i className={`bi ${getSortIcon('artist')} ms-1`}></i>
                      </div>
                    </th>
                    <th 
                      scope="col"
                      className="cursor-pointer user-select-none"
                      onClick={() => handleSort('genre')}
                    >
                      <div className="d-flex align-items-center">
                        Genre
                        <i className={`bi ${getSortIcon('genre')} ms-1`}></i>
                      </div>
                    </th>
                    <th 
                      scope="col"
                      className="cursor-pointer user-select-none"
                      onClick={() => handleSort('releaseDate')}
                    >
                      <div className="d-flex align-items-center">
                        Release Date
                        <i className={`bi ${getSortIcon('releaseDate')} ms-1`}></i>
                      </div>
                    </th>
                    <th 
                      scope="col"
                      className="cursor-pointer user-select-none"
                      onClick={() => handleSort('status')}
                    >
                      <div className="d-flex align-items-center">
                        Status
                        <i className={`bi ${getSortIcon('status')} ms-1`}></i>
                      </div>
                    </th>
                    <th scope="col" className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTracks.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="text-center py-5">
                        <div className="text-muted">
                          <i className="bi bi-music-note display-1"></i>
                          <p className="mt-2 mb-0">
                            {searchTerm || statusFilter !== 'all' 
                              ? 'No tracks match your search criteria' 
                              : 'No tracks uploaded yet'
                            }
                          </p>
                          {(!searchTerm && statusFilter === 'all') && (
                            <Link href="/upload" className="btn btn-primary mt-3">
                              <i className="bi bi-plus-circle me-2"></i>
                              Upload Your First Track
                            </Link>
                          )}
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredTracks.map((track) => (
                      <tr key={track.id}>
                        <td>
                          <div className="d-flex align-items-center">
                            <div className="bg-primary bg-opacity-10 p-2 rounded me-3">
                              <i className="bi bi-music-note text-primary"></i>
                            </div>
                            <div>
                              <h6 className="mb-0">{track.title}</h6>
                              <small className="text-muted">ID: {track.id}</small>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="fw-medium">{track.artist}</span>
                        </td>
                        <td>
                          <span className="badge bg-light text-dark">{track.genre}</span>
                        </td>
                        <td>{formatDate(track.releaseDate)}</td>
                        <td>
                          <span className={`badge ${getStatusBadge(track.status)}`}>
                            {track.status.charAt(0).toUpperCase() + track.status.slice(1)}
                          </span>
                        </td>
                        <td>
                          <div className="d-flex gap-1 justify-content-end">
                            <Link 
                              href={`/track/${track.id}`}
                              className="btn btn-sm btn-outline-primary"
                              title="View Details"
                            >
                              <i className="bi bi-eye"></i>
                            </Link>
                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => confirmDelete(track)}
                              title="Delete Track"
                            >
                              <i className="bi bi-trash"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Results Count */}
        {filteredTracks.length > 0 && (
          <div className="mt-3 text-muted text-center">
            Showing {filteredTracks.length} of {tracks.length} tracks
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  <i className="bi bi-exclamation-triangle text-warning me-2"></i>
                  Confirm Delete
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowDeleteModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <p>Are you sure you want to delete the track <strong>"{trackToDelete?.title}"</strong> by <strong>{trackToDelete?.artist}</strong>?</p>
                <p className="text-muted mb-0">This action cannot be undone.</p>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowDeleteModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => handleDelete(trackToDelete.id)}
                >
                  <i className="bi bi-trash me-2"></i>
                  Delete Track
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}