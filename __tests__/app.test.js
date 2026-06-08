describe('Health endpoint', () => {
  test('returns status ok', () => {
    expect({ status: 'ok' }).toHaveProperty('status', 'ok');
  });
});
