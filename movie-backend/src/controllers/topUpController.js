import TopUpRequest from "../models/TopUpRequest.js";
import User from "../models/User.js";

const generateTransferCode = () => {
  return `NAP${Date.now()}${Math.floor(Math.random() * 1000)}`;
};

export const createTopUpRequest = async (req, res) => {
  try {
    const { amount } = req.body;

    if (!amount || Number(amount) < 1000) {
      return res.status(400).json({
        message: "Minimum top up amount is 1000"
      });
    }

    const transferCode = generateTransferCode();

    const request = await TopUpRequest.create({
      user: req.user._id,
      amount: Number(amount),
      transferCode
    });

    return res.status(201).json({
      message: "Top up request created. Please transfer money and wait for approval.",
      request
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getMyTopUpRequests = async (req, res) => {
  try {
    const requests = await TopUpRequest.find({ user: req.user._id })
      .sort({ createdAt: -1 });

    return res.json(requests);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getPendingTopUpRequests = async (req, res) => {
  try {
    const requests = await TopUpRequest.find({ status: "pending" })
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    return res.json(requests);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const approveTopUpRequest = async (req, res) => {
  try {
    const request = await TopUpRequest.findById(req.params.id).populate("user");

    if (!request) {
      return res.status(404).json({ message: "Top up request not found" });
    }

    if (request.status !== "pending") {
      return res.status(400).json({ message: "This request has already been processed" });
    }

    const user = await User.findById(request.user._id);

    user.balance += request.amount;
    await user.save();

    request.status = "approved";
    request.approvedBy = req.user._id;
    request.approvedAt = new Date();
    await request.save();

    return res.json({
      message: "Top up approved successfully",
      balance: user.balance,
      request
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const rejectTopUpRequest = async (req, res) => {
  try {
    const request = await TopUpRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: "Top up request not found" });
    }

    if (request.status !== "pending") {
      return res.status(400).json({ message: "This request has already been processed" });
    }

    request.status = "rejected";
    request.approvedBy = req.user._id;
    request.approvedAt = new Date();
    await request.save();

    return res.json({
      message: "Top up request rejected",
      request
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};