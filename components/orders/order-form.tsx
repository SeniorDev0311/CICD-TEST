'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Order, OrderStatus, OrderPriority, OrderItem } from '@/lib/types';
import { generateOrderNumber, generateTrackingNumber } from '@/lib/utils';
import { Plus, Trash2 } from 'lucide-react';

interface OrderFormProps {
  order?: Order;
  mode: 'create' | 'edit';
}

const statusOptions = [
  { value: 'pending', label: 'Pending' },
  { value: 'processing', label: 'Processing' },
  { value: 'shipped', label: 'Shipped' },
  { value: 'in_transit', label: 'In Transit' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'cancelled', label: 'Cancelled' },
];

const priorityOptions = [
  { value: 'low', label: 'Low' },
  { value: 'normal', label: 'Normal' },
  { value: 'high', label: 'High' },
  { value: 'urgent', label: 'Urgent' },
];

export function OrderForm({ order, mode }: OrderFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    customerName: order?.customerName || '',
    customerEmail: order?.customerEmail || '',
    customerPhone: order?.customerPhone || '',
    status: order?.status || 'pending',
    priority: order?.priority || 'normal',
    pickupStreet: order?.pickupAddress.street || '',
    pickupCity: order?.pickupAddress.city || '',
    pickupState: order?.pickupAddress.state || '',
    pickupPostalCode: order?.pickupAddress.postalCode || '',
    pickupCountry: order?.pickupAddress.country || 'USA',
    deliveryStreet: order?.deliveryAddress.street || '',
    deliveryCity: order?.deliveryAddress.city || '',
    deliveryState: order?.deliveryAddress.state || '',
    deliveryPostalCode: order?.deliveryAddress.postalCode || '',
    deliveryCountry: order?.deliveryAddress.country || 'USA',
    notes: order?.notes || '',
    shippingCost: order?.shippingCost?.toString() || '0',
  });

  const [items, setItems] = useState<OrderItem[]>(
    order?.items || [{ id: '1', name: '', quantity: 1, weight: 0, price: 0 }]
  );

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleItemChange = (index: number, field: keyof OrderItem, value: string | number) => {
    setItems((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
  };

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      { id: Date.now().toString(), name: '', quantity: 1, weight: 0, price: 0 },
    ]);
  };

  const removeItem = (index: number) => {
    if (items.length > 1) {
      setItems((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // In a real app, you would send this to your backend
    const orderData = {
      id: order?.id || Date.now().toString(),
      orderNumber: order?.orderNumber || generateOrderNumber(),
      trackingNumber: order?.trackingNumber || generateTrackingNumber(),
      customerName: formData.customerName,
      customerEmail: formData.customerEmail,
      customerPhone: formData.customerPhone,
      status: formData.status as OrderStatus,
      priority: formData.priority as OrderPriority,
      pickupAddress: {
        street: formData.pickupStreet,
        city: formData.pickupCity,
        state: formData.pickupState,
        postalCode: formData.pickupPostalCode,
        country: formData.pickupCountry,
      },
      deliveryAddress: {
        street: formData.deliveryStreet,
        city: formData.deliveryCity,
        state: formData.deliveryState,
        postalCode: formData.deliveryPostalCode,
        country: formData.deliveryCountry,
      },
      items,
      totalWeight: items.reduce((sum, item) => sum + item.weight * item.quantity, 0),
      totalPrice: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      shippingCost: parseFloat(formData.shippingCost) || 0,
      notes: formData.notes,
      createdAt: order?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      estimatedDelivery: order?.estimatedDelivery || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    };

    console.log('Order data:', orderData);
    setIsSubmitting(false);
    router.push('/orders');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Customer Information */}
      <Card>
        <CardHeader>
          <CardTitle>Customer Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Input
              id="customerName"
              name="customerName"
              label="Customer Name"
              value={formData.customerName}
              onChange={handleInputChange}
              required
            />
            <Input
              id="customerEmail"
              name="customerEmail"
              type="email"
              label="Email"
              value={formData.customerEmail}
              onChange={handleInputChange}
              required
            />
            <Input
              id="customerPhone"
              name="customerPhone"
              type="tel"
              label="Phone"
              value={formData.customerPhone}
              onChange={handleInputChange}
              required
            />
          </div>
        </CardContent>
      </Card>

      {/* Order Status */}
      <Card>
        <CardHeader>
          <CardTitle>Order Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            <Select
              id="status"
              name="status"
              label="Status"
              value={formData.status}
              onChange={handleInputChange}
              options={statusOptions}
            />
            <Select
              id="priority"
              name="priority"
              label="Priority"
              value={formData.priority}
              onChange={handleInputChange}
              options={priorityOptions}
            />
          </div>
        </CardContent>
      </Card>

      {/* Addresses */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Pickup Address</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              id="pickupStreet"
              name="pickupStreet"
              label="Street Address"
              value={formData.pickupStreet}
              onChange={handleInputChange}
              required
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                id="pickupCity"
                name="pickupCity"
                label="City"
                value={formData.pickupCity}
                onChange={handleInputChange}
                required
              />
              <Input
                id="pickupState"
                name="pickupState"
                label="State"
                value={formData.pickupState}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                id="pickupPostalCode"
                name="pickupPostalCode"
                label="Postal Code"
                value={formData.pickupPostalCode}
                onChange={handleInputChange}
                required
              />
              <Input
                id="pickupCountry"
                name="pickupCountry"
                label="Country"
                value={formData.pickupCountry}
                onChange={handleInputChange}
                required
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Delivery Address</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              id="deliveryStreet"
              name="deliveryStreet"
              label="Street Address"
              value={formData.deliveryStreet}
              onChange={handleInputChange}
              required
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                id="deliveryCity"
                name="deliveryCity"
                label="City"
                value={formData.deliveryCity}
                onChange={handleInputChange}
                required
              />
              <Input
                id="deliveryState"
                name="deliveryState"
                label="State"
                value={formData.deliveryState}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                id="deliveryPostalCode"
                name="deliveryPostalCode"
                label="Postal Code"
                value={formData.deliveryPostalCode}
                onChange={handleInputChange}
                required
              />
              <Input
                id="deliveryCountry"
                name="deliveryCountry"
                label="Country"
                value={formData.deliveryCountry}
                onChange={handleInputChange}
                required
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Order Items */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Order Items</CardTitle>
            <Button type="button" variant="outline" size="sm" onClick={addItem}>
              <Plus size={16} className="mr-1" />
              Add Item
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {items.map((item, index) => (
              <div
                key={item.id}
                className="flex flex-wrap items-end gap-4 rounded-lg border border-zinc-200 p-4 dark:border-zinc-700"
              >
                <div className="flex-1 min-w-[200px]">
                  <Input
                    id={`item-name-${index}`}
                    label="Item Name"
                    value={item.name}
                    onChange={(e) => handleItemChange(index, 'name', e.target.value)}
                    required
                  />
                </div>
                <div className="w-24">
                  <Input
                    id={`item-qty-${index}`}
                    type="number"
                    label="Qty"
                    value={item.quantity}
                    onChange={(e) => handleItemChange(index, 'quantity', parseInt(e.target.value) || 0)}
                    min={1}
                    required
                  />
                </div>
                <div className="w-28">
                  <Input
                    id={`item-weight-${index}`}
                    type="number"
                    label="Weight (lbs)"
                    value={item.weight}
                    onChange={(e) => handleItemChange(index, 'weight', parseFloat(e.target.value) || 0)}
                    step="0.1"
                    min={0}
                    required
                  />
                </div>
                <div className="w-28">
                  <Input
                    id={`item-price-${index}`}
                    type="number"
                    label="Price ($)"
                    value={item.price}
                    onChange={(e) => handleItemChange(index, 'price', parseFloat(e.target.value) || 0)}
                    step="0.01"
                    min={0}
                    required
                  />
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => removeItem(index)}
                  disabled={items.length === 1}
                  className="text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  <Trash2 size={18} />
                </Button>
              </div>
            ))}
          </div>

          <div className="mt-4">
            <Input
              id="shippingCost"
              name="shippingCost"
              type="number"
              label="Shipping Cost ($)"
              value={formData.shippingCost}
              onChange={handleInputChange}
              step="0.01"
              min={0}
              className="max-w-xs"
            />
          </div>
        </CardContent>
      </Card>

      {/* Notes */}
      <Card>
        <CardHeader>
          <CardTitle>Additional Notes</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleInputChange}
            placeholder="Add any special instructions or notes..."
            rows={4}
          />
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex justify-end gap-4">
        <Button type="button" variant="outline" onClick={() => router.back()}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : mode === 'create' ? 'Create Order' : 'Update Order'}
        </Button>
      </div>
    </form>
  );
}
