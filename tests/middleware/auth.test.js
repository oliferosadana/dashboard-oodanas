const { isAdmin, isAuthenticated } = require('../../middleware/auth');

describe('Auth Middleware', () => {
  let mockReq, mockRes, mockNext;

  beforeEach(() => {
    mockReq = {
      session: {},
      flash: jest.fn(),
    };
    mockRes = {
      redirect: jest.fn(),
    };
    mockNext = jest.fn();
  });

  describe('isAdmin', () => {
    it('should call next() for admin user', () => {
      mockReq.session.user = { role: 'admin' };
      
      isAdmin(mockReq, mockRes, mockNext);
      
      expect(mockNext).toHaveBeenCalled();
      expect(mockRes.redirect).not.toHaveBeenCalled();
    });

    it('should redirect to login for non-admin user', () => {
      mockReq.session.user = { role: 'user' };
      
      isAdmin(mockReq, mockRes, mockNext);
      
      expect(mockRes.redirect).toHaveBeenCalledWith('/admin/login');
      expect(mockNext).not.toHaveBeenCalled();
    });

    it('should redirect to login for no user', () => {
      isAdmin(mockReq, mockRes, mockNext);
      
      expect(mockRes.redirect).toHaveBeenCalledWith('/admin/login');
      expect(mockNext).not.toHaveBeenCalled();
    });
  });

  describe('isAuthenticated', () => {
    it('should call next() for authenticated user', () => {
      mockReq.session.user = { id: 1, username: 'test' };
      
      isAuthenticated(mockReq, mockRes, mockNext);
      
      expect(mockNext).toHaveBeenCalled();
      expect(mockRes.redirect).not.toHaveBeenCalled();
    });

    it('should redirect to login for unauthenticated user', () => {
      isAuthenticated(mockReq, mockRes, mockNext);
      
      expect(mockRes.redirect).toHaveBeenCalledWith('/admin/login');
      expect(mockNext).not.toHaveBeenCalled();
    });
  });
});
