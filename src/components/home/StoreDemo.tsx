'use client'

import Image from 'next/image'
import { useState } from 'react'
import styles from './StoreDemo.module.css'

export function StoreDemo() {
  const [ordered, place] = useState(false)
  return (
    <div className={styles.scene} role="group" aria-label="Interactive store demo. No real orders or messages.">
      <div className={styles.stage} data-ordered={ordered}>
        <div className={styles.phone}>
          <div className={styles.photo}>
            <Image src="/images/olive.webp" alt="Olive pleated dress in a sample online store" fill preload unoptimized />
            <span>Store demo</span>
          </div>
          <div className={styles.product}>
            <strong>Olive pleated dress</strong>
            <small>Olive green · Size M</small>
            <button onClick={() => place(!ordered)}>{ordered ? 'Reset demo' : 'Try a demo order'} <span aria-hidden>→</span></button>
          </div>
        </div>
        <div role="status" aria-atomic="true">
          <div className={styles.stock}>
            <svg viewBox="0 0 24 24" aria-hidden><path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5"/></svg>
            <div><small>Inventory</small><strong>{ordered ? '11 in stock' : '12 in stock'}</strong></div>
          </div>
          <div className={styles.update}>
            <svg viewBox="0 0 24 24" aria-hidden><path d="M21 11a9 9 0 0 1-12 9l-6 1 1-6A9 9 0 1 1 21 11Z"/><path d="m8 11 3 3 5-6"/></svg>
            <div><small>Customer update</small><strong>{ordered ? 'Order confirmed' : 'Awaiting order'}</strong></div>
          </div>
        </div>
      </div>
    </div>
  )
}
