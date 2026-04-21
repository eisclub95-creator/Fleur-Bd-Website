import { 
  collection, 
  getDocs, 
  getDoc, 
  doc, 
  query, 
  where, 
  orderBy, 
  limit, 
  addDoc, 
  updateDoc, 
  deleteDoc,
  serverTimestamp,
  QueryConstraint
} from 'firebase/firestore';
import { db, handleFirestoreError } from '../lib/firebase';
import { Product, Order } from '../types';

const PRODUCTS_COLLECTION = 'products';
const ORDERS_COLLECTION = 'orders';
const SETTINGS_COLLECTION = 'settings';

export const productService = {
  async getProducts(filters: { category?: string, featured?: boolean, search?: string, showInactive?: boolean } = {}) {
    try {
      const constraints: QueryConstraint[] = [orderBy('createdAt', 'desc')];
      
      if (filters.category && filters.category !== 'all') {
        constraints.push(where('category', '==', filters.category));
      }
      
      if (filters.featured) {
        constraints.push(where('featured', '==', true));
      }

      // Hide inactive products by default unless explicitly requested (for Admin)
      if (!filters.showInactive) {
        constraints.push(where('active', '==', true));
      }

      const q = query(collection(db, PRODUCTS_COLLECTION), ...constraints);
      const snapshot = await getDocs(q);
      
      let products = snapshot.docs.map(doc => {
        const data = doc.data();
        return { id: doc.id, _id: doc.id, ...data } as Product;
      });

      if (filters.search) {
        const term = filters.search.toLowerCase();
        products = products.filter(p => p.name.toLowerCase().includes(term));
      }

      return products;
    } catch (error) {
      handleFirestoreError(error, 'list', PRODUCTS_COLLECTION);
    }
  },

  async getProductBySlug(slug: string) {
    try {
      const q = query(collection(db, PRODUCTS_COLLECTION), where('slug', '==', slug), limit(1));
      const snapshot = await getDocs(q);
      if (snapshot.empty) return null;
      const d = snapshot.docs[0];
      const data = d.data();
      return { id: d.id, _id: d.id, ...data } as Product;
    } catch (error) {
      handleFirestoreError(error, 'get', `${PRODUCTS_COLLECTION}/${slug}`);
    }
  },

  async addProduct(product: Partial<Product>) {
    try {
      const docRef = await addDoc(collection(db, PRODUCTS_COLLECTION), {
        ...product,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return docRef.id;
    } catch (error) {
      handleFirestoreError(error, 'create', PRODUCTS_COLLECTION);
    }
  },

  async updateProduct(id: string, updates: Partial<Product>) {
    try {
      const docRef = doc(db, PRODUCTS_COLLECTION, id);
      await updateDoc(docRef, {
        ...updates,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      handleFirestoreError(error, 'update', `${PRODUCTS_COLLECTION}/${id}`);
    }
  },

  async deleteProduct(id: string) {
    try {
      const docRef = doc(db, PRODUCTS_COLLECTION, id);
      await deleteDoc(docRef);
    } catch (error) {
      handleFirestoreError(error, 'delete', `${PRODUCTS_COLLECTION}/${id}`);
    }
  }
};

export const orderService = {
  async createOrder(order: Partial<Order>) {
    try {
      const orderNumber = `FLEUR-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;
      const docRef = await addDoc(collection(db, ORDERS_COLLECTION), {
        ...order,
        orderNumber,
        status: 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return { id: docRef.id, orderNumber };
    } catch (error) {
      handleFirestoreError(error, 'create', ORDERS_COLLECTION);
    }
  }
};

export const settingsService = {
  async getSettings() {
    try {
      const q = query(collection(db, SETTINGS_COLLECTION), limit(1));
      const snapshot = await getDocs(q);
      if (snapshot.empty) {
        // Return default if none exists
        return {
          storeName: "fleur",
          tagline: "A symphony of budget-friendly elegance",
          announcementText: "Free delivery above ৳1500 · New arrivals weekly"
        };
      }
      return snapshot.docs[0].data();
    } catch (error) {
      handleFirestoreError(error, 'get', SETTINGS_COLLECTION);
    }
  }
};
