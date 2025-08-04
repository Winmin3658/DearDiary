import jwtAxios from "../util/jwtUtil"
import { API_SERVER_HOST } from "./diaryApi"

const host = `${API_SERVER_HOST}/api/products`

export const postAdd = async (product) => {
    //파일업로드 할때에는 기본값인 ‘Content-Type’: ‘application/json’을 ‘multipart/form-data’ 변경해야됨
    const header = { headers: { 'Content-Type': 'multipart/form-data' } };
    const res = await jwtAxios.post(`${host}/`, product, header);
    return res.data;
};

export const getList = async (pageParam) => {
    if (!pageParam) {
        // pageParam이 없는 경우, 모든 데이터를 가져오는 API를 호출
        const res = await jwtAxios.get(`${host}/all`);
        return res.data; // 전체 리스트 반환
    }
    const { page, size, date } = pageParam;
    const res = await jwtAxios.get(`${host}/list`, {
        params: { page, size, date },
        // Authorization 없이 요청
        withCredentials: true // 만약 쿠키 기반 인증이 필요한 경우
    });
    return res.data;
};

export const getArchiveList = async (pageParam) => {
    const { page, size } = pageParam;
    const res = await jwtAxios.get(`${host}/archive`, {
        params: { page, size },
        withCredentials: true
    });
    return res.data;
};

export const getOne = async (tno) => {
    const res = await jwtAxios.get(`${host}/${tno}`)
    return res.data
}

export const putOne = async (pno, product) => {
    const header = { headers: { "Content-Type": "multipart/form-data" } }
    const res = await jwtAxios.put(`${host}/${pno}`
        , product, header)
    return res.data
}

export const deleteOne = async (pno) => {
    const res = await jwtAxios.delete(`${host}/${pno}`)
    return res.data
}