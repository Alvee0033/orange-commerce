"use client";

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, Truck, AlertCircle, Clock3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { trackShipment } from '@/lib/api/shipping';

type TrackView = {
  trackingNumber: string;
  carrier: string;
  status: string;
  estimatedDelivery: string;
  address: string;
};

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const initialTrackingNumber = searchParams.get('trackingNumber') || '';
  const initialOrderId = searchParams.get('id') || '';

  const [query, setQuery] = useState(initialTrackingNumber || initialOrderId);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<TrackView | null>(null);

  const runTracking = async (value: string) => {
    if (!value.trim()) return;
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const data = await trackShipment(value.trim());
      setResult({
        trackingNumber: data.trackingNumber,
        carrier: data.carrier,
        status: data.status,
        estimatedDelivery: new Date(data.estimatedDelivery).toLocaleString(),
        address: `${data.address.line1}, ${data.address.city}, ${data.address.state}`,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to track this shipment.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialTrackingNumber) {
      runTracking(initialTrackingNumber);
    }
  }, [initialTrackingNumber]);

  return (
    <div className="bg-white min-h-screen py-16">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-heading font-extrabold text-dark">
            Track <span className="text-primary">Your Order</span>
          </h1>
          <p className="text-gray mt-2">Use your shipment tracking number for live updates.</p>
        </div>

        <form
          className="bg-primary-light/20 p-6 rounded-3xl flex flex-col md:flex-row gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            runTracking(query);
          }}
        >
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter tracking number (e.g. TRK-123456789)"
            className="h-12 bg-white"
          />
          <Button type="submit" disabled={loading} className="h-12 px-6 bg-primary hover:bg-primary-dark font-bold">
            <Search size={16} className="mr-2" />
            {loading ? 'Tracking...' : 'Track'}
          </Button>
        </form>

        {error ? (
          <div className="mt-4 p-4 rounded-xl border border-red-200 bg-red-50 text-red-700 text-sm font-semibold flex items-center gap-2">
            <AlertCircle size={16} /> {error}
          </div>
        ) : null}

        {result ? (
          <section className="mt-8 grid gap-4">
            <article className="p-6 rounded-3xl border">
              <p className="text-xs uppercase tracking-widest font-bold text-primary">Tracking Number</p>
              <h2 className="text-2xl font-black text-dark mt-1">{result.trackingNumber}</h2>
            </article>
            <article className="p-6 rounded-3xl border grid md:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-gray font-semibold">Carrier</p>
                <p className="font-bold text-dark">{result.carrier}</p>
              </div>
              <div>
                <p className="text-gray font-semibold">Status</p>
                <p className="font-bold text-primary capitalize">{result.status.replaceAll('_', ' ')}</p>
              </div>
              <div>
                <p className="text-gray font-semibold">ETA</p>
                <p className="font-bold text-dark">{result.estimatedDelivery}</p>
              </div>
            </article>
            <article className="p-6 rounded-3xl border bg-gray-50">
              <p className="font-semibold text-dark flex items-center gap-2"><Truck size={16} /> Delivery Address</p>
              <p className="text-gray mt-2">{result.address}</p>
            </article>
          </section>
        ) : (
          <div className="mt-8 p-6 rounded-3xl border bg-gray-50 text-gray text-sm flex items-center gap-2">
            <Clock3 size={16} /> Enter a tracking number to check latest shipment status.
          </div>
        )}
      </div>
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense fallback={<div className="container mx-auto p-16 text-center">Loading tracking page...</div>}>
      <TrackOrderContent />
    </Suspense>
  );
}
