import Container from '../ui/container';

export default function Footer() {
  return (
    <div className="bg-primary ">
      <Container>
        <div className="flex flex-col  md:flex-row justify-between md:items-start py-14">
          <div className="max-w-75 pb-6 md:pb-0">
            <h3 className="text-yellow text-2xl font-logo font-bold pb-2 md:pb-0">LodgeLens</h3>
            <p className="text-white text-sm">
              The smart lodge finder built for University of Nigeria, Nsukka students. Find your
              home, your way.
            </p>
          </div>
          <div className="flex flex-col md:flex-row items-start gap-8 text-white">
            <div>
              <h4 className="text-yellow">Product</h4>
              <ul className="text-sm">
                <li>
                  <a href="">How it Works</a>
                </li>
                <li>
                  <a href="">Browse Lodges</a>
                </li>
                <li>
                  <a href="">Search Tips</a>
                </li>
                <li>
                  <a href="">Contact Support</a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-yellow">Landlords</h4>
              <ul className="text-sm">
                <li>
                  <a href="">List Your Lodge</a>
                </li>
                <li>
                  <a href="">Pricing</a>
                </li>
                <li>
                  <a href="">FAQ</a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-yellow">Areas We Cover</h4>
              <ul className="text-sm">
                <li>
                  <a href="">Odim</a>
                </li>
                <li>
                  <a href="">Hilltop</a>
                </li>
                <li>
                  <a href="">Odenigwe</a>
                </li>
                <li>
                  <a href="">Behind Flat</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-t border-black pt-6 pb-6">
          <div className=" flex flex-col md:flex-row justify-between md:items-center text-xs text-white">
            <p>© 2026 LodgeLens. Built with love for UNN students.</p>
            <p>Nsukka, Enugu State, Nigeria</p>
          </div>
        </div>
      </Container>
    </div>
  );
}
