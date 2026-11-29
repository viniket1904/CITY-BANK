export const readAccounts = () =>
  JSON.parse(localStorage.getItem('bank-accounts') || '[]')

export const saveAccounts = (accounts) =>
  localStorage.setItem('bank-accounts', JSON.stringify(accounts))

export const money = (n) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2
  }).format(Number(n || 0))

export const currentAccount = () => {
  const id = localStorage.getItem('bank-current-account')

  return readAccounts().find(
    a => String(a.accno) === String(id)
  ) || null
}

export const setCurrentAccount = (accno) =>
  localStorage.setItem('bank-current-account', String(accno))

export const clearCurrentAccount = () =>
  localStorage.removeItem('bank-current-account')