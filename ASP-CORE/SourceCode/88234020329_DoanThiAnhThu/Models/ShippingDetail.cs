using System.ComponentModel.DataAnnotations;

namespace _88234020329_DoanThiAnhThu.Models;

public class ShippingDetail
{
    public int ID { get; set; }

    [Display(Name = "Tên")]
    [Required(ErrorMessage = "Vui lòng nhập họ tên người nhận")]
    public string Name { get; set; }

    [Display(Name = "Địa chỉ")]
    [Required(ErrorMessage = "Vui lòng nhập địa chỉ giao hàng")]
    public string Address { get; set; }

    [Display(Name = "Email")]
    [Required(ErrorMessage = "Vui lòng nhập email")]
    [EmailAddress(ErrorMessage = "Email chưa đúng định dạng")]
    public string Email { get; set; }

    [Display(Name = "Mobile")]
    [Required(ErrorMessage = "Vui lòng nhập số điện thoại")]
    [Phone(ErrorMessage = "Số điện thoại chưa đúng định dạng")]
    public string Mobile { get; set; }

    [Display(Name = "Ngày giao")]
    [DataType(DataType.Date)]
    [DisplayFormat(DataFormatString = "{0:yyyy-MM-dd}", ApplyFormatInEditMode = true)]
    public DateTime ReleaseDate { get; set; }
}
