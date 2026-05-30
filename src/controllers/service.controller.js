const asyncHandler = require('../utils/asyncHandler');
const serviceService = require('../services/service.service');
const { successResponse } = require('../utils/response');

const createService = asyncHandler(async (req, res) => {
  const service = await serviceService.createService({
    ...req.body,
    userId: req.user.id,
  });

  return successResponse(res, 201, 'Service created successfully', { service });
});

const listServices = asyncHandler(async (req, res) => {
  const services = await serviceService.listServices(req.user.id);
  return successResponse(res, 200, 'Services fetched successfully', { services });
});

module.exports = { createService, listServices };
