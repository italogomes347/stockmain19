import { STARTER_PRODUCTS } from '../data/initialData.js';
const PREFIX = 'stockmain-data-v1';
const read = (key, fallback) => { try { const value = JSON.parse(localStorage.getItem(key)); return value ?? fallback; } catch { return fallback; } };
const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { throw new Error('O armazenamento deste navegador está cheio. Exporte seus dados e libere espaço.'); } };
const userId = () => read('stockmain-session', null)?.user?.id || 'guest';
const inventoryKey = () => PREFIX + ':' + userId() + ':inventory';
const profileKey = () => PREFIX + ':' + userId() + ':profile';
const accounts = () => read('stockmain-accounts', []);
const saveAccounts = (value) => write('stockmain-accounts', value);
const publicUser = (u) => ({ id:u.id, name:u.name, email:u.email, role:u.role, active:u.active !== false, createdAt:u.createdAt });
export async function getInventory() {
 const key = inventoryKey();
 const data = read(key, { products:[], activities:[], updatedAt:'' });
 const existing = Array.isArray(data.products) ? data.products : [];
 const existingIds = new Set(existing.map((product) => String(product.id)));
 const missing = STARTER_PRODUCTS.filter((product) => !existingIds.has(product.id));
 if (missing.length) {
   const products = [...existing, ...missing];
   const activities = Array.isArray(data.activities) ? [...data.activities] : [];
   activities.unshift({ id: 'catalogo-inicial-stockmain', title: 'Catálogo inicial adicionado', detail: missing.length + ' produtos iniciais adicionados ao estoque.', time: new Date().toLocaleString('pt-BR'), type: 'ajuste', createdAt: new Date().toISOString() });
   const next = { ...data, products, activities: activities.slice(0, 500), updatedAt: new Date().toISOString() };
   write(key, next);
   return next;
 }
 return data;
}
export async function saveInventory(data) { write(inventoryKey(), { ...data, updatedAt:new Date().toISOString() }); return { success:true }; }
export async function getProfile() { return { profile:read(profileKey(), {}) }; }
export async function updateProfile(profile) { write(profileKey(), profile); const list=accounts(); const i=list.findIndex(u=>u.id===userId()); if(i>=0){list[i]={...list[i],name:profile.name};saveAccounts(list);} return { profile }; }
export async function changePassword(currentPassword,newPassword) { const list=accounts(); const i=list.findIndex(u=>u.id===userId()); if(i<0 || list[i].password!==currentPassword) throw new Error('Senha atual incorreta.'); if(newPassword.length<10) throw new Error('A nova senha deve ter pelo menos 10 caracteres.'); list[i].password=newPassword;saveAccounts(list);return {success:true}; }
export async function localRequest(action,payload={}) {
 const list=accounts(); const i=list.findIndex(u=>u.id===payload.userId);
 if(action==='listManagedUsers') return {users:list.map(publicUser)};
 if(action==='getSupplierDirectory') return {users:list.filter(u=>u.role==='supplier').map(publicUser)};
 if(action==='createManagedUser'){if(list.some(u=>u.email===String(payload.email).toLowerCase()))throw new Error('Este e-mail já está cadastrado.');if(String(payload.password||'').length<10)throw new Error('A senha deve ter pelo menos 10 caracteres.');list.push({id:crypto.randomUUID(),name:payload.name,email:String(payload.email).toLowerCase(),password:payload.password,role:payload.role||'user',active:true,createdAt:new Date().toISOString()});saveAccounts(list);return {success:true};}
 if(action==='updateManagedUser'){if(i<0)throw new Error('Conta não encontrada.');list[i]={...list[i],name:payload.name,email:String(payload.email).toLowerCase(),role:payload.role};saveAccounts(list);return {success:true};}
 if(action==='resetManagedPassword'){if(i<0)throw new Error('Conta não encontrada.');list[i].password=payload.password;saveAccounts(list);return {success:true};}
 if(action==='deleteManagedUser'){if(i<0)throw new Error('Conta não encontrada.');list.splice(i,1);saveAccounts(list);return {success:true};}
 throw new Error('Operação não disponível.');
}
