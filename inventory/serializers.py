from rest_framework import serializers
from .models import Supplier, Product, Stock, Order, OrderItem

class SupplierSerializer(serializers.ModelSerializer):
    class Meta:
        model = Supplier
        fields = '__all__'

class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = '__all__'

class StockSerializer(serializers.ModelSerializer):
    class Meta:
        model = Stock
        fields = '__all__'

class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = ['product', 'quantity']

class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True)

    class Meta:
        model = Order
        fields = ['id', 'created_at', 'items']

    def create(self, validated_data):
        items_data = validated_data.pop('items')
        order = Order.objects.create()
        for item in items_data:
            product = item['product']
            quantity = item['quantity']

            stock = Stock.objects.get(product=product)
            if stock.quantity < quantity:
                raise serializers.ValidationError(f'Not enough stock for {product.name}')
            stock.quantity -= quantity
            stock.save()

            OrderItem.objects.create(order=order, product=product, quantity=quantity)
        return order
