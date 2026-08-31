'use client';

import { ProgressModalProps } from '@/sharedTypes/sharedTypes';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import styles from './progressModal.module.css';
import ProgressModalSuccess from './ProgressModalSuccess';

export default function ProgressModal({ isOpen, onClose }: ProgressModalProps) {
  const router = useRouter();

  const [progressValues, setProgressValues] = useState<string[]>([
    '',
    '',
    '',
    '',
    '',
  ]);

  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  console.log('ProgressModal state:', { isOpen, isSuccessOpen });

  const handleChange = (index: number, value: string) => {
    setProgressValues((prev) => {
      const newValues = [...prev];
      newValues[index] = value;
      return newValues;
    });
  };

  const handleSave = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsSuccessOpen(true);
    setProgressValues(['', '', '', '', '']);
    setTimeout(() => {
      onClose();
    }, 3000);
  };

  const handleOverlayClick = () => {
    onClose();
  };

  useEffect(() => {
    if (isSuccessOpen) {
      const timer = setTimeout(() => {
        setIsSuccessOpen(false);
        router.push('/skyfitnesspro/main');
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [isSuccessOpen, router]);

  if (!isOpen && !isSuccessOpen) return null;

  return (
    <>
      {isOpen && (
        <div className={styles.modalOverlay} onClick={handleOverlayClick}>
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <h4 className={styles.progressHeading}>Мой прогресс</h4>
            <div className={styles.progressEntWpapper}>
              {progressValues.map((val, index) => (
                <div key={index} className={styles.progressEntBox}>
                  <p className={styles.progressTitle}>
                    Сколько раз вы сделали упражнение?
                  </p>
                  <input
                    name={`progress-${index}`}
                    className={styles.progressEnt}
                    type="number"
                    placeholder="0"
                    onChange={(e) => handleChange(index, e.target.value)}
                    value={val}
                  />
                </div>
              ))}
            </div>
            <button
              type="button"
              className={styles.progressBtn}
              onClick={handleSave}
            >
              Сохранить
            </button>
          </div>
        </div>
      )}
      {isSuccessOpen && <ProgressModalSuccess isOpen={isSuccessOpen} />}
    </>
  );
}
