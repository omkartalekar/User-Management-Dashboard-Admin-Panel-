import './styles.css';

function ViewUserModal({ isOpen, onClose, user }) {
  if (!isOpen || !user) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="view-modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>User Details</h2>
        <div className="user-details">
          <div className="detail-row">
            <span className="detail-label">Name:</span>
            <span className="detail-value">{user.name}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Email:</span>
            <span className="detail-value">{user.email}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Phone:</span>
            <span className="detail-value">{user.phone}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Company:</span>
            <span className="detail-value">{user.company?.name || 'N/A'}</span>
          </div>
          {user.website && (
            <div className="detail-row">
              <span className="detail-label">Website:</span>
              <span className="detail-value">{user.website}</span>
            </div>
          )}
          {user.address && (
            <div className="detail-row">
              <span className="detail-label">Address:</span>
              <span className="detail-value">
                {user.address.street}, {user.address.city}
              </span>
            </div>
          )}
        </div>
        <div className="modal-actions">
          <button onClick={onClose} className="close-btn">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default ViewUserModal;
