import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { getProfile } from "../services/userService";

function Account() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const loadProfile = async () => {
      const res = await getProfile();
      setProfile(res.data);
    };

    loadProfile();
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "#00152d", color: "white" }}>
      <Navbar />

      <div className="container py-5 text-center">
        <h1 className="fw-bold mb-3">{profile?.name}</h1>
        <p className="mb-1">
          <strong>Email:</strong> {profile?.email}
        </p>
        <p className="mb-1">
          <strong>Tuổi:</strong> {profile?.age}
        </p>
        <p className="mb-1">
          <strong>Vai trò:</strong> {profile?.role}
        </p>
        <p className="mb-4">
          <strong>Số dư:</strong>{" "}
          <span className="text-danger fw-bold">{profile?.balance ?? 0} đ</span>
        </p>

        <div className="d-flex justify-content-center">
          <div className="card border-0 shadow p-4" style={{ maxWidth: "700px", width: "100%", background: "#041b36", color: "white" }}>
            <h3 className="mb-3">Tài khoản của bạn</h3>
            <p className="text-secondary">
              User chỉ được xem phim, nạp tiền và quản lý tài khoản cá nhân.
              Admin mới có quyền thêm, sửa, xóa phim.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Account;