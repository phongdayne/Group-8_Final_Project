import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { getProfile } from "../services/userService";
import {
  createTopUpRequest,
  getMyTopUpRequests
} from "../services/topUpService";

function Wallet() {
  const [profile, setProfile] = useState(null);
  const [amount, setAmount] = useState("");
  const [currentRequest, setCurrentRequest] = useState(null);
  const [requests, setRequests] = useState([]);

  const loadProfile = async () => {
    try {
      const res = await getProfile();
      setProfile(res.data);
    } catch (err) {
      alert(err.response?.data?.message || "Cannot load profile");
    }
  };

  const loadRequests = async () => {
    try {
      const res = await getMyTopUpRequests();
      setRequests(res.data);
    } catch (err) {
      alert(err.response?.data?.message || "Cannot load top up requests");
    }
  };

  useEffect(() => {
    loadProfile();
    loadRequests();
  }, []);

  const handleCreateRequest = async (e) => {
    e.preventDefault();

    try {
      const res = await createTopUpRequest({ amount: Number(amount) });
      setCurrentRequest(res.data.request);
      setAmount("");
      loadRequests();
      alert("Đã tạo yêu cầu nạp tiền. Hãy quét mã và chuyển khoản đúng nội dung.");
    } catch (err) {
      alert(err.response?.data?.message || "Create request failed");
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#00152d", color: "white" }}>
      <Navbar />

      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card border-0 shadow mb-4" style={{ background: "#041b36", color: "white" }}>
              <div className="card-body p-4">
                <h2 className="mb-4 text-center">Wallet</h2>

                <p><strong>Name:</strong> {profile?.name}</p>
                <p><strong>Email:</strong> {profile?.email}</p>
                <p>
                  <strong>Balance:</strong>{" "}
                  <span className="text-warning fw-bold">{profile?.balance ?? 0} đ</span>
                </p>

                <hr className="border-secondary" />

                <form onSubmit={handleCreateRequest}>
                  <div className="mb-3">
                    <label className="form-label">Số tiền muốn nạp</label>
                    <input
                      type="number"
                      className="form-control"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="Ví dụ: 10000"
                    />
                  </div>

                  <button type="submit" className="btn btn-warning w-100 fw-bold">
                    Tạo yêu cầu nạp tiền
                  </button>
                </form>

                <p className="text-secondary mt-3 mb-0">
                  Sau khi bạn chuyển khoản, admin sẽ kiểm tra giao dịch rồi mới cộng tiền vào ví.
                </p>
              </div>
            </div>

            {currentRequest && (
              <div className="card border-0 shadow mb-4" style={{ background: "#041b36", color: "white" }}>
                <div className="card-body p-4 text-center">
                  <h3 className="mb-4">Quét mã để chuyển tiền</h3>

                  <img
                    src="/qr-vpbank.jpg"
                    alt="QR VPBank"
                    className="img-fluid rounded mb-4"
                    style={{ maxWidth: "320px" }}
                  />

                  <p className="mb-1"><strong>Ngân hàng:</strong> VPBank</p>
                  <p className="mb-1"><strong>Chủ tài khoản:</strong> LE TRAN NGOC PHONG</p>
                  <p className="mb-1"><strong>Số tài khoản:</strong> 0865324808</p>
                  <p className="mb-1"><strong>Số tiền:</strong> {currentRequest.amount} đ</p>
                  <p className="mb-3">
                    <strong>Nội dung chuyển khoản:</strong>{" "}
                    <span className="text-warning fw-bold">{currentRequest.transferCode}</span>
                  </p>

                  <div className="alert alert-info text-start">
                    <strong>Lưu ý:</strong> Bạn phải chuyển khoản đúng số tiền và đúng nội dung.
                    Sau khi admin xác nhận giao dịch, số dư mới được cộng vào ví.
                  </div>
                </div>
              </div>
            )}

            <div className="card border-0 shadow" style={{ background: "#041b36", color: "white" }}>
              <div className="card-body p-4">
                <h4 className="mb-3">Lịch sử yêu cầu nạp tiền</h4>

                {requests.length === 0 ? (
                  <p className="text-secondary">Chưa có yêu cầu nào.</p>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-dark table-bordered align-middle">
                      <thead>
                        <tr>
                          <th>Số tiền</th>
                          <th>Nội dung CK</th>
                          <th>Trạng thái</th>
                          <th>Ngày tạo</th>
                        </tr>
                      </thead>
                      <tbody>
                        {requests.map((item) => (
                          <tr key={item._id}>
                            <td>{item.amount} đ</td>
                            <td>{item.transferCode}</td>
                            <td>
                              {item.status === "pending" && <span className="badge bg-warning text-dark">Pending</span>}
                              {item.status === "approved" && <span className="badge bg-success">Approved</span>}
                              {item.status === "rejected" && <span className="badge bg-danger">Rejected</span>}
                            </td>
                            <td>{new Date(item.createdAt).toLocaleString()}</td>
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
      </div>
    </div>
  );
}

export default Wallet;