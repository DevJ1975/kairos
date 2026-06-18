import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ShootDay = 1 | 2;

interface ProductionContextValue {
  productionId: string;
  selectedDay: ShootDay;
  setSelectedDay: (day: ShootDay) => void;
}

const ProductionContext = createContext<ProductionContextValue | null>(null);

const dayKey = (productionId: string) => `kairos:selectedDay:${productionId}`;

export function ProductionProvider({
  productionId,
  children,
}: {
  productionId: string;
  children: React.ReactNode;
}) {
  const [selectedDay, setSelectedDayState] = useState<ShootDay>(1);

  // Restore the persisted day for this production so it survives backgrounding.
  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(dayKey(productionId)).then((value) => {
      if (active && (value === '1' || value === '2')) {
        setSelectedDayState(Number(value) as ShootDay);
      }
    });
    return () => {
      active = false;
    };
  }, [productionId]);

  const setSelectedDay = (day: ShootDay) => {
    setSelectedDayState(day);
    AsyncStorage.setItem(dayKey(productionId), String(day)).catch(() => undefined);
  };

  return (
    <ProductionContext.Provider value={{ productionId, selectedDay, setSelectedDay }}>
      {children}
    </ProductionContext.Provider>
  );
}

export function useProductionContext() {
  const context = useContext(ProductionContext);
  if (!context) {
    throw new Error('useProductionContext must be used within ProductionProvider');
  }
  return context;
}
