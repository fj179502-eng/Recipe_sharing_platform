const { User } = require('./src/models');

async function checkUserAvatar() {
    try {
        console.log('🔍 Checking user ID 1 avatar...\n');

        const user = await User.findByPk(1);

        if (!user) {
            console.log('❌ User ID 1 not found');
            return;
        }

        console.log('✅ User found:');
        console.log('  ID:', user.id);
        console.log('  Username:', user.username);
        console.log('  Email:', user.email);
        console.log('  Avatar URL:', user.avatar);
        console.log('  Bio:', user.bio);
        console.log('\n📝 If the avatar URL is wrong, you can update it manually.');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
}

checkUserAvatar();
