import * as Crypto from 'expo-crypto';

// Hash the password using SHA-256
export async function hashPassword(password: string): Promise<string> {
    return await Crypto.digestStringAsync(
        Crypto.CryptoDigestAlgorithm.SHA256,
        password
    );
}

// Compare raw password with stored hashed password
export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
    const hashedInput = await hashPassword(password);
    return hashedInput === hashedPassword;
}
