import { products } from './data/products';
import { users } from './data/users';
import { Product } from './entities/product.entity';
import { User } from './entities/user.entity';
import { closeOrm, getEm } from './env/postgresql-connection';

export const seedProducts = async (): Promise<void> => {
  const em = await getEm();

  try {
    await Promise.all(
      products.map((item) => em.upsert(Product, {
        id: item.id,
        title: item.title,
        description: item.description,
        price: item.price,
      })),
    );

    await Promise.all(
      users.map((item) => em.upsert(User, {
        id: item.id,
        email: item.email,
        password: item.password,
        role: item.role,
      })),
    );

    await em.flush();
    console.log('Products and users seeded successfully');
  } finally {
    await closeOrm();
  }
};

if (require.main === module) {
  seedProducts().catch((err) => {
    console.error('Failed to seed data:', err);
    process.exit(1);
  });
}
