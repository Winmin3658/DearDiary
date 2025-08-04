import { useDispatch, useSelector } from "react-redux"
import { Navigate, createSearchParams, useNavigate } from "react-router-dom"
import { loginPostAsync, logout } from "../slices/loginSlice"
import { setCookie } from "../util/cookieUtil";

const useCustomLogin = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const loginState = useSelector(state => state.loginSlice) //-------로그인 상태
    const isLogin = loginState.email ? true : false //----------로그인 여부
    const doLogin = async (loginParam) => { //----------로그인 함수
        const action = await dispatch(loginPostAsync(loginParam));
        let data = action.payload;

        // Rejected 상태일 경우 payload에 error 정보가 포함될 수 있음
        if (action.meta.requestStatus === 'rejected') {
            // 백엔드에서 보낸 에러 응답의 data 속성을 확인
            if (action.payload && action.payload.response && action.payload.response.data) {
                data = action.payload.response.data;
            } else {
                // 일반적인 네트워크 오류 등
                data = { error: "NETWORK_ERROR" };
            }
        }

        if (data && !data.error) {
            // ✅ 로그인 성공 시 쿠키 저장
            setCookie("member", {
                accessToken: data.accessToken,
                refreshToken: data.refreshToken,
                email: data.email,
                nickname: data.nickname, // 닉네임 추가
            }, 1); // 유효기간: 1일
        }

        return data;
    }
    const doLogout = () => { //---------------로그아웃 함수
        dispatch(logout())
    }
    const moveToPath = (path) => { //페이지 이동 replace:true 뒤로이동 방지
        navigate({ pathname: path }, { replace: true })
    }
    const moveToLogin = () => { //로그인 페이지로 이동
        navigate({ pathname: '/member/login' }, { replace: true })
    }
    const moveToLoginReturn = () => { // 현재 위치를 대체하며 /member/login 으로 즉시 이동
        return <Navigate replace to="/member/login" />
    }
    const exceptionHandle = (ex) => {
        console.log("Exception ----------------------------------------------- ")
        console.log(ex)
        const errorMsg = ex.response.data.error
        const errorStr = createSearchParams({ error: errorMsg }).toString()
        if (errorMsg === 'REQUIRE_LOGIN') {
            alert("로그인 해야만 합니다.")
            navigate({ pathname: '/member/login', search: errorStr })
            return
        }
        if (ex.response.data.error === 'ERROR_ACCESSDENIED') {
            alert("해당 메뉴를 사용할 수 있는 권한이 없습니다.")
            navigate({ pathname: '/member/login', search: errorStr })
            return
        }
    }
    return { loginState, isLogin, doLogin, doLogout, moveToPath, moveToLogin, moveToLoginReturn, exceptionHandle }
}
export default useCustomLogin