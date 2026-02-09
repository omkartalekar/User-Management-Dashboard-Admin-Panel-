import './ViewUserModal.css';

function ViewUserModal({ isOpen, onClose, user }) {
  if (!isOpen || !user) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="view-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>User Details</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <div className="user-details">
          <div className="detail-row">
            <label>Name:</label>
            <span>{user.name}</span>
          </div>

          <div className="detail-row">
            <label>Email:</label>
            <span>{user.email}</span>
          </div>

          <div className="detail-row">
            <label>Phone:</label>
            <span>{user.phone}</span>
          </div>

          <div className="detail-row">
            <label>Company:</label>
            <span>{user.company.name}</span>
          </div>

          {user.address && (
            <div className="detail-row">
              <label>Address:</label>
              <span>
                {user.address.street}, {user.address.suite}, {user.address.city}
              </span>
            </div>
          )}

          {user.website && (
            <div className="detail-row">
              <label>Website:</label>
              <span>{user.website}</span>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button className="close-footer-btn" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

export default ViewUserModal;
