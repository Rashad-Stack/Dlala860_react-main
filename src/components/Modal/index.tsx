import AllAchievements from "@/pages/Progress/_components/AllAchievements";
import CreateRoomForm from "@/pages/Rooms/_components/CreateRoomForm";
import ForgotPassword from "../Auth/ForgotPassword";
import LoginForm from "../Auth/LoginForm";
import SignUpForm from "../Auth/SignUpForm";
import useModal from "./useModal";
import ContactUsForm from "../Auth/ContactUsForm";
import UpdatePasswordForm from "../Auth/UpdatePasswordForm";

export default function Modals() {
  const { Modal } = useModal();
  return (
    <>
      <Modal modalId="modal" openId="login" className="rounded-md md:max-w-md!">
        <LoginForm />
      </Modal>

      <Modal
        modalId="modal"
        openId="signup"
        className="rounded-md md:max-w-md!"
      >
        <SignUpForm />
      </Modal>

      <Modal modalId="modal" openId="create-room" className="bg-card">
        <CreateRoomForm />
      </Modal>

      <Modal modalId="modal" openId="contact-us" className="bg-card">
        <ContactUsForm />
      </Modal>

      <Modal
        modalId="modal"
        openId="forgot-password"
        className="rounded-md md:max-w-md!"
      >
        <ForgotPassword />
      </Modal>
      <Modal
        modalId="modal"
        openId="update-password"
        className="rounded-md md:max-w-md!"
      >
        <UpdatePasswordForm />
      </Modal>

      <Modal modalId="modal" openId="achievements" className="max-w-4xl">
        <AllAchievements />
      </Modal>
    </>
  );
}
