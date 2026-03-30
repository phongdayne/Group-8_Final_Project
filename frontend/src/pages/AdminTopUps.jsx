import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import {
  getPendingTopUpRequests,
  approveTopUpRequest,
  rejectTopUpRequest
} from "../services/topUpService";

function AdminTopUps() {
  const [requests, setRequests] = useState([]);
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const loadRequests = async () => {
    try {
      const res = await getPendingTopUpRequests();
      setRequests(res.data);
    } catch (err) {
      alert(err.response?.data?.message || "Cannot load pending requests");
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleApprove = async (id) => {
    try {
      await approveTopUpRequest(id);
      alert("Đã duyệt nạp tiền");
      loadRequests();
    } catch (err) {
      alert(err.response?.data?.message || "Approve failed");
    }
  };

  const handleReject = async (id) => {
    try {
      await rejectTopUpRequest(id);
      alert("Đã từ chối yêu cầu");
      loadRequests();
    } catch (err) {
      alert(err.response?.data?.message || "Reject failed");
    }
  };

  if (user?.role !== "admin") {
    return (
      <div style={{ minHeight: "100vh", background: "#00152d", color: "white" }}>
        <Navbar />
        <div className="container py-5">
          <h3>Bạn không có quyền truy cập trang này.</h3>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#00152d", color: "white" }}>
      <Navbar />

      <div className="container py-5">
        <div className="card border-0 shadow" style={{ background: "#041b36", color: "white" }}>
          <div className="card-body p-4">
            <h2 className="mb-4">Duyệt yêu cầu nạp tiền</h2>

            {requests.length === 0 ? (
              <p className="text-secondary">Không có yêu cầu pending.</p>
            ) : (
              <div className="table-responsive">
                <table className="table table-dark table-bordered align-middle">
                  <thead>
                    <tr>
                      <th>User</th>
                      <th>Email</th>
                      <th>Số tiền</th>
                      <th>Nội dung CK</th>
                      <th>Ngày tạo</th>
                      <th>Hành động</th>
                    </tr>
                  </thead>
                  <tbody>
                    {requests.map((item) => (
                      <tr key={item._id}>
                        <td>{item.user?.name}</td>
                        <td>{item.user?.email}</td>
                        <td>{item.amount} đ</td>
                        <td>{item.transferCode}</td>
                        <td>{new Date(item.createdAt).toLocaleString()}</td>
                        <td>
                          <div className="d-flex gap-2">
                            <button
                              className="btn btn-success btn-sm"
                              onClick={() => handleApprove(item._id)}
                            >
                              Duyệt
                            </button>

                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => handleReject(item._id)}
                            >
                              Từ chối
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminTopUps;