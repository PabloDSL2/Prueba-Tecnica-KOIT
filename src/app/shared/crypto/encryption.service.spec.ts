import { EncryptionService } from './encryption.service';

describe('EncryptionService', () => {
  const service = new EncryptionService();

  it('cifra y recupera el texto original', async () => {
    const encrypted = await service.encrypt('sesión de ñandú');

    expect(encrypted).not.toContain('sesi');
    expect(await service.decrypt(encrypted)).toBe('sesión de ñandú');
  });

  it('rechaza un dato que no es válido', async () => {
    await expectAsync(service.decrypt('dato-alterado')).toBeRejected();
  });
});
