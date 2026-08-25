const asyncHandler = require('../../utils/asyncHandler');

describe('asyncHandler', () => {
  test('invokes the wrapped function with req, res, next', async () => {
    const req = {};
    const res = {};
    const next = jest.fn();
    const fn = jest.fn().mockResolvedValue('ok');

    await asyncHandler(fn)(req, res, next);

    expect(fn).toHaveBeenCalledWith(req, res, next);
  });

  test('forwards a rejected/thrown error to next()', async () => {
    const req = {};
    const res = {};
    const next = jest.fn();
    const error = new Error('Something broke');
    const fn = jest.fn().mockRejectedValue(error);

    await asyncHandler(fn)(req, res, next);

    expect(next).toHaveBeenCalledWith(error);
  });
});
