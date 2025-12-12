const { User } = require('./src/models');

async function updateUserAvatar() {
    try {
        console.log('🔄 Updating user ID 1 avatar...\n');

        // You can either:
        // 1. Use a URL from the internet (recommended for quick fix)
        // 2. Upload a new file to the uploads folder and use that path

        // Option 1: Use a pizza image URL from the internet
        const newAvatarUrl = 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=400&fit=crop';

        // Option 2: If you have uploaded a file, use this format:
        // const newAvatarUrl = 'http://localhost:5000/uploads/your-pizza-image.jpg';

        const user = await User.findByPk(1);

        if (!user) {
            console.log('❌ User ID 1 not found');
            return;
        }

        console.log('📝 Current avatar:', user.avatar);

        user.avatar = newAvatarUrl;
        await user.save();

        console.log('✅ Avatar updated successfully!');
        console.log('📝 New avatar:', user.avatar);
        console.log('\n🎉 Refresh your browser to see the pizza image!');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
}

updateUserAvatar();
