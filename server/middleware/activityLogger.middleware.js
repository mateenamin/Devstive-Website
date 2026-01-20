
import activityLogService from '../services/activityLog.service.js';

const activityLogger = (descriptionGenerator) => {
  return async (req, res, next) => {
    // Capture the original end function to log after response is sent
    const originalEnd = res.end;
    let responseBody;
    
    // Optional: Capture response body if needed for detailed logging (use with caution)
    // const originalWrite = res.write;
    // res.write = function (chunk) {
    //   responseBody = chunk;
    //   return originalWrite.apply(res, arguments);
    // };

    res.end = function (chunk, encoding) {
      res.end = originalEnd;
      res.end(chunk, encoding);
      
      const userId = req.user?.id || req.userId || res.locals.userId || null;
      const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
      const action = `${req.method} ${req.originalUrl}`;
      
      let description = "User performed an action";
      if (typeof descriptionGenerator === 'function') {
        description = descriptionGenerator(req, res);
      } else if (typeof descriptionGenerator === 'string') {
        description = descriptionGenerator;
      }

      // Fire and forget logging (don't await to avoid blocking response)
      activityLogService.createLog({
        userId,
        action,
        description,
        ip,
        timestamp: new Date()
      }).catch(err => {
        console.error("Failed to create activity log:", err);
      });
    };
    
    next();
  };
};

export default activityLogger;
