export const useSessionMock = () => {
  return {
    user: {
      name: 'Dev User',
      roles: ['admin', 'dev'],
    },
    isLoading: false,
  };
};
