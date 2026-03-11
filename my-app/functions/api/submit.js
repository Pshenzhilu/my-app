// functions/api/submit.js
import { createClient } from '@supabase/supabase-js';

export async function onRequestPost(context) {
    // 这里会从环境变量读取你的密钥（环境变量下一步设置）
    const { request, env } = context;
    const { imageUrl, description } = await request.json();

    // 从环境变量中获取你的 Supabase 地址和密钥
    const supabaseUrl = env.SUPABASE_URL;
    const supabaseKey = env.SUPABASE_ANON_KEY;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // 将数据存入你建的 posts 表
    const { error } = await supabase
        .from('posts')
        .insert([{ image_url: imageUrl, description: description }]);

    if (error) {
        return new Response(JSON.stringify({ error: error.message }), { status: 500 });
    }
    return new Response(JSON.stringify({ success: true }), {
        headers: { 'Access-Control-Allow-Origin': '*' }
    });
}