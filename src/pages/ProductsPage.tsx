import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProductStore } from '../store/productStore';
import { useAuthStore } from '../store/authStore';
import ProductModal from '../components/ProductModal';
import type { Product } from '../types';

export default function ProductsPage() {
  const { products, loading, error, fetchProducts, deleteProduct, currentPage, itemsPerPage, setPage } = useProductStore();
  const { logout } = useAuthStore();
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => { fetchProducts(); }, []);

  const handleLogout = () => { logout(); navigate('/login'); };

  const handleEdit = (product: Product) => { setSelectedProduct(product); setModalOpen(true); };

  const handleCreate = () => { setSelectedProduct(null); setModalOpen(true); };

  const handleDelete = async (id: string) => {
    await deleteProduct(id);
    setDeleteConfirm(null);
    showSuccess('Producto eliminado correctamente');
  };

  const handleModalSuccess = (msg: string) => { setModalOpen(false); showSuccess(msg); };

  const showSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const totalPages = Math.ceil(products.length / itemsPerPage);
  const paginated = products.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Gestión de Productos</h1>
        <div style={styles.headerActions}>
          <button onClick={handleCreate} style={styles.btnPrimary}>+ Nuevo Producto</button>
          <button onClick={handleLogout} style={styles.btnLogout}>Cerrar sesión</button>
        </div>
      </div>

      {successMsg && <div style={styles.success}>{successMsg}</div>}
      {error && <div style={styles.error}>{error}</div>}

      {loading ? (
        <div style={styles.loading}>Cargando productos...</div>
      ) : (
        <>
          <div style={styles.tableWrapper}>
            <table style={styles.table}>
              <thead>
                <tr style={styles.thead}>
                  <th style={styles.th}>Nombre</th>
                  <th style={styles.th}>Descripción</th>
                  <th style={styles.th}>Precio</th>
                  <th style={styles.th}>Stock</th>
                  <th style={styles.th}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {paginated.length === 0 ? (
                  <tr><td colSpan={5} style={styles.empty}>No hay productos. ¡Crea el primero!</td></tr>
                ) : (
                  paginated.map((product) => (
                    <tr key={product._id} style={styles.tr}>
                      <td style={styles.td}>{product.name}</td>
                      <td style={styles.td}>{product.description || '—'}</td>
                      <td style={styles.td}>${product.price.toLocaleString('es-CO')}</td>
                      <td style={styles.td}>
                        <span style={{ ...styles.badge, backgroundColor: product.stock > 0 ? '#dcfce7' : '#fee2e2', color: product.stock > 0 ? '#16a34a' : '#dc2626' }}>
                          {product.stock}
                        </span>
                      </td>
                      <td style={styles.td}>
                        <button onClick={() => handleEdit(product)} style={styles.btnEdit}>Editar</button>
                        <button onClick={() => setDeleteConfirm(product._id)} style={styles.btnDelete}>Eliminar</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div style={styles.pagination}>
              <button onClick={() => setPage(currentPage - 1)} disabled={currentPage === 1} style={styles.pageBtn}>← Anterior</button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button key={i + 1} onClick={() => setPage(i + 1)} style={{ ...styles.pageBtn, ...(currentPage === i + 1 ? styles.pageActive : {}) }}>{i + 1}</button>
              ))}
              <button onClick={() => setPage(currentPage + 1)} disabled={currentPage === totalPages} style={styles.pageBtn}>Siguiente →</button>
            </div>
          )}
        </>
      )}

      {deleteConfirm && (
        <div style={styles.overlay}>
          <div style={styles.confirmBox}>
            <p style={styles.confirmText}>¿Estás seguro de eliminar este producto?</p>
            <div style={styles.confirmActions}>
              <button onClick={() => handleDelete(deleteConfirm)} style={styles.btnDelete}>Sí, eliminar</button>
              <button onClick={() => setDeleteConfirm(null)} style={styles.btnEdit}>Cancelar</button>
            </div>
          </div>
        </div>
      )}

      {modalOpen && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setModalOpen(false)}
          onSuccess={handleModalSuccess}
        />
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: { padding: '2rem', maxWidth: '1100px', margin: '0 auto' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' },
  title: { fontSize: '1.75rem', color: '#1f2937', margin: 0 },
  headerActions: { display: 'flex', gap: '0.75rem' },
  btnPrimary: { padding: '0.6rem 1.2rem', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 },
  btnLogout: { padding: '0.6rem 1.2rem', backgroundColor: '#f3f4f6', color: '#374151', border: '1px solid #d1d5db', borderRadius: '8px', cursor: 'pointer' },
  btnEdit: { padding: '0.4rem 0.8rem', backgroundColor: '#fef3c7', color: '#92400e', border: 'none', borderRadius: '6px', cursor: 'pointer', marginRight: '0.5rem', fontWeight: 500 },
  btnDelete: { padding: '0.4rem 0.8rem', backgroundColor: '#fee2e2', color: '#dc2626', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 500 },
  tableWrapper: { overflowX: 'auto', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.08)' },
  table: { width: '100%', borderCollapse: 'collapse', backgroundColor: 'white' },
  thead: { backgroundColor: '#f9fafb' },
  th: { padding: '0.875rem 1rem', textAlign: 'left', fontSize: '0.875rem', fontWeight: 600, color: '#6b7280', borderBottom: '1px solid #e5e7eb' },
  tr: { borderBottom: '1px solid #f3f4f6' },
  td: { padding: '0.875rem 1rem', fontSize: '0.9rem', color: '#374151' },
  badge: { padding: '0.25rem 0.6rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 600 },
  empty: { textAlign: 'center', padding: '2rem', color: '#9ca3af' },
  pagination: { display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '1.5rem' },
  pageBtn: { padding: '0.5rem 0.875rem', border: '1px solid #d1d5db', borderRadius: '6px', cursor: 'pointer', backgroundColor: 'white', color: '#374151' },
  pageActive: { backgroundColor: '#3b82f6', color: 'white', borderColor: '#3b82f6' },
  loading: { textAlign: 'center', padding: '3rem', color: '#6b7280', fontSize: '1.1rem' },
  success: { backgroundColor: '#dcfce7', color: '#16a34a', padding: '0.75rem 1rem', borderRadius: '8px', marginBottom: '1rem' },
  error: { backgroundColor: '#fee2e2', color: '#dc2626', padding: '0.75rem 1rem', borderRadius: '8px', marginBottom: '1rem' },
  overlay: { position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 },
  confirmBox: { backgroundColor: 'white', padding: '2rem', borderRadius: '12px', maxWidth: '400px', width: '90%' },
  confirmText: { fontSize: '1rem', color: '#1f2937', marginBottom: '1.5rem', textAlign: 'center' },
  confirmActions: { display: 'flex', justifyContent: 'center', gap: '1rem' },
};