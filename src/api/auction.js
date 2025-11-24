import axios from './axios';

export const getActiveAuctions = () => axios.get('/auctions/active');
export const getAuction = (auctionId) => axios.get(`/auctions/${auctionId}`);
export const createAuction = (data) => axios.post('/auctions', data);
export const makeBid = (auctionId, monto) => axios.post(`/auctions/${auctionId}/bid`, { monto });
export const getAuctionResult = (auctionId) => axios.get(`/auctions/${auctionId}/result`);
