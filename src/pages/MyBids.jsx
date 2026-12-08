import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api/api'

const MyBids = () => {
  const [bids, setBids] = useState([])

  const loadMyBids = async () => {
    try {
      const data = await api.getMyBids()
      setBids(data)
    } catch (error) {
      console.error('Ошибка загрузки моих ставок:', error)
    }
  }

  useEffect(() => {
    loadMyBids()
  }, [])


  const total = bids.length
  const winningCount = bids.filter(bid => bid.isWinning).length
  const totalAmount = bids.reduce((sum, bid) => sum + (bid.amount || 0), 0)

  return (
    <div className="container">
      <div className="page-header">
        <h1>Мои ставки</h1>
        <p className="page-subtitle">История ваших ставок на товары</p>
      </div>

      <div className="bids-summary">
        <div className="summary-card">
          <span className="summary-value">{total}</span>
          <span className="summary-label">Всего ставок</span>
        </div>
        <div className="summary-card winning">
          <span className="summary-value">{winningCount}</span>
          <span className="summary-label">Лидирующих ставок</span>
        </div>
        <div className="summary-card">
          <span className="summary-value">
            {totalAmount.toLocaleString('ru-RU')} ₽
          </span>
          <span className="summary-label">Общая сумма</span>
        </div>
      </div>

      <div className="bids-list">
        {bids.map(bid => (
          <div
            key={bid.id}
            className={`bid-item ${bid.isWinning ? 'winning' : ''}`}
          >
            <img
              src={bid.imageUrl || 'https://via.placeholder.com/80x80'}
              alt={bid.title}
              className="bid-item-image"
            />

            <div className="bid-item-content">
              <div className="bid-item-header">
                <Link to={`/item/${bid.itemId}`} className="bid-item-title">
                  {bid.title}
                </Link>

                {bid.isWinning ? (
                  <span className="winning-badge">🏆 Лидирую</span>
                ) : (
                  <span className="outbid-badge">Перебита</span>
                )}
              </div>

              <div className="bid-item-meta">
                <span>⏰ {bid.date}</span>
                <span>
                  💰 Начальная: {bid.startingPrice?.toLocaleString('ru-RU')} ₽
                </span>
              </div>
            </div>

            <div className="bid-item-amount">
              <span className="bid-amount">
                {bid.amount.toLocaleString('ru-RU')} ₽
              </span>
              <span className="bid-status">Моя ставка</span>

              {!bid.isWinning && bid.currentHighest && (
                <div className="current-highest">
                  Текущая: {bid.currentHighest.toLocaleString('ru-RU')} ₽
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MyBids