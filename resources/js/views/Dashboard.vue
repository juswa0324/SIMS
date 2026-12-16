
<script setup>
import {
    Wallet,
    Package,
    Users,
    ShoppingCart,
    TrendingUp,
    TrendingDown,
    AlertTriangle,
    CheckCircle,
    XCircle,
    ArrowRight
} from '@lucide/vue';

// Dashboard summary cards
const stats = [
    {
        title: 'Total Sales',
        value: '₱125,450.00',
        note: '+12.5% from yesterday',
        icon: Wallet,
        color: 'blue',
        trend: 'up'
    },
    {
        title: 'Total Products',
        value: '1,250',
        note: 'Products registered',
        icon: Package,
        color: 'purple',
        trend: null
    },
    {
        title: 'Total Customers',
        value: '845',
        note: '+8.2% from last month',
        icon: Users,
        color: 'orange',
        trend: 'up'
    },
    {
        title: 'Total Transactions',
        value: '320',
        note: 'Transactions today',
        icon: ShoppingCart,
        color: 'green',
        trend: null
    }
];

// Recent transactions
const recentTransactions = [
    {
        id: 'TRX-001',
        customer: 'John Smith',
        date: 'Dec 16, 2026',
        amount: '₱5,250.00',
        status: 'Completed'
    },
    {
        id: 'TRX-002',
        customer: 'Maria Santos',
        date: 'Dec 16, 2026',
        amount: '₱3,800.00',
        status: 'Completed'
    },
    {
        id: 'TRX-003',
        customer: 'David Cruz',
        date: 'Dec 16, 2026',
        amount: '₱1,450.00',
        status: 'Pending'
    },
    {
        id: 'TRX-004',
        customer: 'Anna Reyes',
        date: 'Dec 15, 2026',
        amount: '₱7,200.00',
        status: 'Completed'
    },
    {
        id: 'TRX-005',
        customer: 'Mark Garcia',
        date: 'Dec 15, 2026',
        amount: '₱950.00',
        status: 'Cancelled'
    }
];

// Inventory summary
const inventorySummary = [
    {
        title: 'In Stock',
        count: 850,
        icon: CheckCircle,
        color: 'green'
    },
    {
        title: 'Low Stock',
        count: 35,
        icon: AlertTriangle,
        color: 'orange'
    },
    {
        title: 'Out of Stock',
        count: 12,
        icon: XCircle,
        color: 'red'
    }
];
</script>

<template>
    <div class="dashboard">

        <!-- Page Heading -->
        <div class="page-heading">
            <div>
                <p class="breadcrumb">Home / Dashboard</p>

                <h1>Sales and Inventory Overview</h1>

                <p class="page-description">
                    A quick summary of your store's performance.
                </p>
            </div>

            <span class="period-label">
                Today
            </span>
        </div>

        <!-- Statistics Cards -->
        <section class="stats-grid">

            <article
                v-for="stat in stats"
                :key="stat.title"
                class="stat-card"
            >
                <div class="stat-card-top">

                    <p>{{ stat.title }}</p>

                    <div
                        class="stat-icon"
                        :class="`stat-icon-${stat.color}`"
                    >
                        <component :is="stat.icon" />
                    </div>

                </div>

                <strong class="stat-value">
                    {{ stat.value }}
                </strong>

                <span class="stat-note">
                    <component
                        v-if="stat.trend"
                        :is="stat.trend === 'up' ? TrendingUp : TrendingDown"
                        :size="13"
                    />

                    {{ stat.note }}
                </span>

            </article>

        </section>

        <!-- Dashboard Bottom Sections -->
        <section class="dashboard-grid">

            <!-- Recent Transactions -->
            <article class="content-panel transactions-panel">

                <div class="panel-heading">
                    <div>
                        <h2>Recent Transactions</h2>
                        <p>Latest sales transactions</p>
                    </div>

                    <button class="dashboard-view-all">
                        View All
                        <ArrowRight :size="15" />
                    </button>
                </div>

                <div class="table-responsive">
                    <table class="dashboard-table">

                        <thead>
                            <tr>
                                <th>Transaction ID</th>
                                <th>Customer</th>
                                <th>Amount</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr
                                v-for="transaction in recentTransactions"
                                :key="transaction.id"
                            >
                                <td class="transaction-id">
                                    {{ transaction.id }}
                                </td>

                                <td>
                                    {{ transaction.customer }}
                                </td>

                                <td class="transaction-amount">
                                    {{ transaction.amount }}
                                </td>

                                <td>
                                    <span
                                        class="transaction-status"
                                        :class="transaction.status.toLowerCase()"
                                    >
                                        {{ transaction.status }}
                                    </span>
                                </td>
                            </tr>
                        </tbody>

                    </table>
                </div>

            </article>

            <!-- Inventory Summary -->
            <article class="content-panel inventory-panel">

                <div class="panel-heading">
                    <div>
                        <h2>Inventory Summary</h2>
                        <p>Current inventory status</p>
                    </div>
                </div>

                <div class="inventory-list">

                    <div
                        v-for="item in inventorySummary"
                        :key="item.title"
                        class="inventory-item"
                    >
                        <div
                            class="inventory-icon"
                            :class="`inventory-icon-${item.color}`"
                        >
                            <component
                                :is="item.icon"
                                :size="19"
                            />
                        </div>

                        <div class="inventory-info">
                            <span>{{ item.title }}</span>
                            <strong>{{ item.count }}</strong>
                        </div>
                    </div>

                </div>

                <button class="inventory-view-all">
                    View Inventory
                    <ArrowRight :size="15" />
                </button>

            </article>

        </section>

    </div>
</template>

<style scoped>
/* Dashboard Layout */

.dashboard {
    display: flex;
    flex-direction: column;
    gap: 24px;
}

.dashboard-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.8fr) minmax(260px, 1fr);
    gap: 16px;
    align-items: start;
}

/* Statistic Icons */

.stat-icon svg {
    width: 17px;
    height: 17px;
}

.stat-icon-purple {
    background: #f5f3ff;
    color: #7c3aed;
}

.stat-icon-green {
    background: #ecfdf5;
    color: #059669;
}

.stat-icon-orange {
    background: #fff7ed;
    color: #ea580c;
}

.stat-note {
    display: flex;
    align-items: center;
    gap: 4px;
}

/* Dashboard Buttons */

.dashboard-view-all,
.inventory-view-all {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    border: 0;
    background: transparent;
    color: #4f46e5;
    cursor: pointer;
    font-size: 11px;
    font-weight: 600;
    white-space: nowrap;
}

.dashboard-view-all:hover,
.inventory-view-all:hover {
    color: #312e81;
}

/* Transactions Table */

.table-responsive {
    width: 100%;
    overflow-x: auto;
}

.dashboard-table {
    width: 100%;
    margin-top: 12px;
    border-collapse: collapse;
    text-align: left;
    white-space: nowrap;
}

.dashboard-table th {
    background: #f8fafc;
    padding: 12px 10px;
    color: #64748b;
    font-size: 10px;
    font-weight: 600;
}

.dashboard-table td {
    border-bottom: 1px solid #f1f5f9;
    padding: 14px 10px;
    color: #475569;
    font-size: 11px;
}

.dashboard-table tbody tr:last-child td {
    border-bottom: 0;
}

.transaction-id {
    color: #4f46e5 !important;
    font-weight: 600;
}

.transaction-amount {
    color: #0f172a !important;
    font-weight: 600;
}

/* Transaction Status */

.transaction-status {
    display: inline-block;
    border-radius: 20px;
    padding: 5px 9px;
    font-size: 10px;
    font-weight: 600;
}

.transaction-status.completed {
    background: #dcfce7;
    color: #15803d;
}

.transaction-status.pending {
    background: #fef3c7;
    color: #b45309;
}

.transaction-status.cancelled {
    background: #fee2e2;
    color: #b91c1c;
}

/* Inventory Summary */

.inventory-list {
    display: flex;
    flex-direction: column;
    gap: 18px;
    padding: 22px 0;
}

.inventory-item {
    display: flex;
    align-items: center;
    gap: 12px;
}

.inventory-icon {
    display: grid;
    width: 38px;
    height: 38px;
    flex: 0 0 38px;
    place-items: center;
    border-radius: 9px;
}

.inventory-icon-green {
    background: #ecfdf5;
    color: #059669;
}

.inventory-icon-orange {
    background: #fff7ed;
    color: #ea580c;
}

.inventory-icon-red {
    background: #fef2f2;
    color: #dc2626;
}

.inventory-info {
    display: flex;
    flex: 1;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
}

.inventory-info span {
    color: #64748b;
    font-size: 12px;
}

.inventory-info strong {
    color: #0f172a;
    font-size: 17px;
}

.inventory-view-all {
    width: 100%;
    justify-content: center;
    border-top: 1px solid #e2e8f0;
    padding-top: 16px;
}

/* Responsive Layout */

@media (max-width: 1100px) {
    .dashboard-grid {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 600px) {
    .dashboard {
        gap: 18px;
    }

    .page-heading {
        flex-wrap: wrap;
    }

    .dashboard-table th,
    .dashboard-table td {
        padding: 12px 8px;
    }
}
</style>
