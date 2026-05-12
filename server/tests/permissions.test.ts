describe('permission model', () => {
  const canApprove = (role: string) => ['owner', 'finance_manager'].includes(role);

  it('allows owner and finance manager to approve payments', () => {
    expect(canApprove('owner')).toBe(true);
    expect(canApprove('finance_manager')).toBe(true);
    expect(canApprove('viewer')).toBe(false);
  });
});
