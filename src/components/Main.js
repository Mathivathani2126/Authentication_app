export default function Main() {
    const handleLogout =()=>{
        localStorage.removeItem('token');
        window.location.href='/login';
    }
    return(
        <div className="container py-5">
            <nav className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="m-0">FaceBook</h3>
                <button className='btn btn-outline-danger' onClick={handleLogout}>LOGOUT</button>
            </nav>
            <div className="text-center">
                <h4>Welcome User</h4>
                <p className="text-muted">You are logged in.This page is protected by your JWT.</p>
            </div>
        </div>
    )
}
