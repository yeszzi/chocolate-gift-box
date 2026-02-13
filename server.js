const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { nanoid } = require('nanoid');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// 메모리에 선물 데이터 저장
const gifts = new Map();

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));
app.use(express.static('public'));

// API: 선물 생성
app.post('/api/gifts', (req, res) => {
    try {
        const { message, image } = req.body;

        if (!message && !image) {
            return res.status(400).json({ error: '메시지나 이미지가 필요합니다.' });
        }

        // 짧은 ID 생성 (6자리)
        const id = nanoid(6);
        
        // 데이터 저장
        gifts.set(id, {
            message: message || '',
            image: image || '',
            createdAt: new Date()
        });

        // 짧은 링크 반환
        const shortUrl = `${req.protocol}://${req.get('host')}/${id}`;
        
        res.json({ 
            id, 
            url: shortUrl,
            success: true 
        });
    } catch (error) {
        console.error('Error creating gift:', error);
        res.status(500).json({ error: '선물 생성 중 오류가 발생했습니다.' });
    }
});

// API: 선물 조회
app.get('/api/gifts/:id', (req, res) => {
    try {
        const { id } = req.params;
        const gift = gifts.get(id);

        if (!gift) {
            return res.status(404).json({ error: '선물을 찾을 수 없습니다.' });
        }

        res.json({
            message: gift.message,
            image: gift.image,
            success: true
        });
    } catch (error) {
        console.error('Error fetching gift:', error);
        res.status(500).json({ error: '선물 조회 중 오류가 발생했습니다.' });
    }
});

// 선물 페이지 라우팅
app.get('/:id', (req, res) => {
    const { id } = req.params;
    
    if (gifts.has(id)) {
        res.sendFile(path.join(__dirname, 'public', 'index.html'));
    } else {
        res.status(404).send('선물을 찾을 수 없습니다.');
    }
});

// 메인 페이지
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 서버 시작
app.listen(PORT, () => {
    console.log(`🎁 초콜릿 선물 상자 서버가 실행중입니다!`);
    console.log(`🌐 http://localhost:${PORT}`);
});

// 24시간 후 오래된 선물 삭제
setInterval(() => {
    const now = new Date();
    for (const [id, gift] of gifts.entries()) {
        const hoursSinceCreation = (now - gift.createdAt) / (1000 * 60 * 60);
        if (hoursSinceCreation > 24) {
            gifts.delete(id);
        }
    }
}, 60 * 60 * 1000);
