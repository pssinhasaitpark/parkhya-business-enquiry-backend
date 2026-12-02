export const getPagination = (totalItems, currentPage = 1, limit = 10) => {
  const totalPages = Math.ceil(totalItems / limit);

  return {
    total: totalItems,
    page: currentPage,
    limit,
    totalPages,
  };
};
