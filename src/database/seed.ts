import 'dotenv/config';
import { DataSource } from 'typeorm';
import { User } from '../users/user.entity';
import { Service } from '../services/service.entity';

const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'freelancehub',
  entities: [User, Service],
  synchronize: true,
});

async function seed() {
  await AppDataSource.initialize();
  console.log('📦 Conexión a base de datos establecida.');

  const userRepo = AppDataSource.getRepository(User);

  // Verificar si el usuario ya existe para evitar duplicados
  const existing = await userRepo.findOne({ where: { email: 'carlos@freelancehub.com' } });

  if (existing) {
    console.log('⚠️  El usuario seed ya existe, no se insertó duplicado.');
  } else {
    const freelancer = userRepo.create({
      name: 'Carlos Mendoza',
      email: 'carlos@freelancehub.com',
      password: 'password123',
    });

    await userRepo.save(freelancer);
    console.log('✅ Usuario freelancer creado:');
    console.log(`   📧 Email:    carlos@freelancehub.com`);
    console.log(`   🔑 Password: password123`);
  }

  await AppDataSource.destroy();
  console.log('🔌 Conexión cerrada. Seed completado.');
}

seed().catch((err) => {
  console.error('❌ Error durante el seed:', err);
  process.exit(1);
});
