// Correct syntax for NodeNext / Browser ESM standards:
import { Product, NewProductPayload } from './types.js';


class InventoryManager {
    // Client-side execution state
    private products: Product[] = [];
    
    // Core structural interface elements
    private form = document.getElementById('productForm') as HTMLFormElement;
    private tableNameInput = document.getElementById('prodName') as HTMLInputElement;
    private tableCategoryInput = document.getElementById('prodCategory') as HTMLSelectElement;
    private tablePriceInput = document.getElementById('prodPrice') as HTMLInputElement;
    private tableBody = document.getElementById('inventoryTableBody') as HTMLTableSectionElement;

    constructor() {
        this.initializeApplication();
    }

    private initializeApplication(): void {
        this.loadPersistentData();
        this.registerEventBindings();
        this.renderViewDisplay();
    }

    private registerEventBindings(): void {
        // Intercept form dispatch events
        this.form.addEventListener('submit', (e: Event) => {
            e.preventDefault();
            this.handleFormSubmission();
        });

        // Delegate table deletion selections dynamically
        this.tableBody.addEventListener('click', (e: Event) => {
            const target = e.target as HTMLElement;
            if (target.classList.contains('delete-btn')) {
                const targetId = target.getAttribute('data-id');
                if (targetId) this.deleteProductRecord(targetId);
            }
        });
    }

    private handleFormSubmission(): void {
        // Enforce strict runtime data validation bounds
        const parsedPrice = parseFloat(this.tablePriceInput.value);
        if (isNaN(parsedPrice) || parsedPrice < 0) {
            alert('Invalid asset value processing parameter.');
            return;
        }

        const payload: NewProductPayload = {
            name: this.tableNameInput.value.trim(),
            category: this.tableCategoryInput.value as Product['category'],
            price: parsedPrice
        };

        this.appendProductRecord(payload);
        this.form.reset();
        this.tableNameInput.focus();
    }

    private appendProductRecord(payload: NewProductPayload): void {
        const item: Product = {
            id: crypto.randomUUID(),
            ...payload,
            timestamp: Date.now()
        };

        this.products.push(item);
        this.saveAndSyncState();
    }

    private deleteProductRecord(id: string): void {
        this.products = this.products.filter(p => p.id !== id);
        this.saveAndSyncState();
    }

    private saveAndSyncState(): void {
        localStorage.setItem('APP_INVENTORY_DATA', JSON.stringify(this.products));
        this.renderViewDisplay();
    }

    private loadPersistentData(): void {
        const structuralData = localStorage.getItem('APP_INVENTORY_DATA');
        if (structuralData) {
            try {
                this.products = JSON.parse(structuralData);
            } catch {
                this.products = [];
            }
        }
    }

    private renderViewDisplay(): void {
        // Clear matching baseline container blocks
        this.tableBody.innerHTML = '';

        if (this.products.length === 0) {
            this.tableBody.innerHTML = `
                <tr>
                    <td colspan="4" style="text-align: center; color: #6b7280;">No records actively maintained.</td>
                </tr>`;
            return;
        }

        // Repopulate dynamic views via fragment rendering
        const UIFragment = document.createDocumentFragment();

        this.products.forEach((product) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><strong>${this.escapeHTML(product.name)}</strong></td>
                <td><span class="badge">${product.category}</span></td>
                <td>$${product.price.toFixed(2)}</td>
                <td>
                    <button class="delete-btn" data-id="${product.id}">Purge</button>
                </td>
            `;
            UIFragment.appendChild(row);
        });

        this.tableBody.appendChild(UIFragment);
    }

    private escapeHTML(str: string): string {
        return str.replace(/[&<>'"]/g, 
            tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
        );
    }
}

// Instantiate view handling logic immediately on runtime entry
document.addEventListener('DOMContentLoaded', () => {
    new InventoryManager();
});
