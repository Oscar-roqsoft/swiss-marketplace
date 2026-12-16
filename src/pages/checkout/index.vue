<script setup>
import { Check, Package, Truck, Home, Mail } from 'lucide-vue-next'

const route = useRoute()
const orderId = computed(() => route.query.id || 'EMX-000000')
const email = computed(() => route.query.email || 'your email')
const ordersStore = useOrdersStore()

const placeOrder = async () => {
  isPlacing.value = true
  try {
    // Simulate network
    await new Promise(resolve => setTimeout(resolve, 1500))

    const orderId = 'EMX-' + Math.floor(100000 + Math.random() * 900000)

    ordersStore.add({
      id: orderId,
      date: new Date().toISOString(),
      status: 'processing',
      items: cart.items.map(i => ({ ...i })),
      subtotal: cart.subtotal,
      shipping: shippingCost.value,
      tax: tax.value,
      total: total.value,
      address: {
        firstName: shipping.firstName,
        lastName: shipping.lastName,
        address: shipping.address,
        city: shipping.city,
        state: shipping.state,
        postalCode: shipping.postalCode,
        country: shipping.country,
        phone: shipping.phone
      },
      paymentMethod:
        payment.method === 'card' ? 'Credit / Debit card'
        : payment.method === 'transfer' ? 'Bank transfer'
        : 'PayPal'
    })

    cart.clear()
    await navigateTo({ path: '/order-success', query: { id: orderId } })
  } catch (e) {
    console.error(e)
    isPlacing.value = false
  }
}
</script>

<template>
  <div class="min-h-[calc(100vh-128px)] bg-[#F7F8FA] px-4 py-12 sm:px-6 lg:px-8 dark:bg-[#080B14]">
    <div class="mx-auto max-w-2xl">

      <!-- Success card -->
      <div class="rounded-2xl border border-[#E5E7EB] bg-white p-8 text-center sm:p-12 dark:border-[#2E3548] dark:bg-[#121621]">

        <!-- Icon -->
        <div class="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#10B981]/10 dark:bg-[#34D399]/10">
          <div class="flex h-12 w-12 items-center justify-center rounded-full bg-[#10B981] dark:bg-[#34D399]">
            <Check class="h-6 w-6 text-white dark:text-[#080B14]" stroke-width="3" />
          </div>
        </div>

        <h1 class="text-[26px] font-bold tracking-[-0.02em] text-[#0F172A] dark:text-[#EDF1F7]">
          Order confirmed
        </h1>
        <p class="mt-2 text-[14px] text-[#64748B] dark:text-[#94A3B8]">
          Thank you for your purchase. We've received your order and will process it shortly.
        </p>

        <!-- Order info -->
        <div class="mx-auto mt-8 max-w-md rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-4 text-left dark:border-[#2E3548] dark:bg-[#1B202E]">
          <div class="flex items-center justify-between border-b border-[#E5E7EB] pb-3 dark:border-[#2E3548]">
            <span class="text-[13px] text-[#64748B] dark:text-[#94A3B8]">Order number</span>
            <span class="text-[14px] font-semibold tabular-nums text-[#0F172A] dark:text-[#EDF1F7]">
              {{ orderId }}
            </span>
          </div>
          <div class="flex items-center justify-between pt-3">
            <span class="text-[13px] text-[#64748B] dark:text-[#94A3B8]">Estimated delivery</span>
            <span class="text-[14px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
              2–3 business days
            </span>
          </div>
        </div>

        <!-- Actions -->
        <div class="mt-8 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
          <NuxtLink
            to="/account/orders"
            class="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 text-[14px] font-semibold text-white transition hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA]"
          >
            <Package class="h-4 w-4" />
            Track order
          </NuxtLink>
          <NuxtLink
            to="/shop"
            class="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-6 text-[14px] font-medium text-[#0F172A] transition hover:border-[#94A3B8] dark:border-[#2E3548] dark:bg-[#121621] dark:text-[#EDF1F7] dark:hover:border-[#64748B]"
          >
            Continue shopping
          </NuxtLink>
        </div>
      </div>

      <!-- What's next -->
      <div class="mt-6 rounded-2xl border border-[#E5E7EB] bg-white p-6 dark:border-[#2E3548] dark:bg-[#121621]">
        <h2 class="text-[15px] font-semibold text-[#0F172A] dark:text-[#EDF1F7]">
          What happens next?
        </h2>
        <ol class="mt-4 space-y-3">
          <li class="flex items-start gap-3">
            <div class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2563EB]/10 text-[11px] font-bold text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]">
              1
            </div>
            <div>
              <p class="text-[14px] font-medium text-[#0F172A] dark:text-[#EDF1F7]">
                Order confirmation email
              </p>
              <p class="text-[13px] text-[#64748B] dark:text-[#94A3B8]">
                We've sent the details to your inbox
              </p>
            </div>
          </li>
          <li class="flex items-start gap-3">
            <div class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2563EB]/10 text-[11px] font-bold text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]">
              2
            </div>
            <div>
              <p class="text-[14px] font-medium text-[#0F172A] dark:text-[#EDF1F7]">
                Order prepared and shipped
              </p>
              <p class="text-[13px] text-[#64748B] dark:text-[#94A3B8]">
                Usually within 24 hours
              </p>
            </div>
          </li>
          <li class="flex items-start gap-3">
            <div class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2563EB]/10 text-[11px] font-bold text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]">
              3
            </div>
            <div>
              <p class="text-[14px] font-medium text-[#0F172A] dark:text-[#EDF1F7]">
                Delivered to your door
              </p>
              <p class="text-[13px] text-[#64748B] dark:text-[#94A3B8]">
                Track in real-time from your account
              </p>
            </div>
          </li>
        </ol>
      </div>

    </div>
  </div>
</template>